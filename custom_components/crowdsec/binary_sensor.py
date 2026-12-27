"""Binary sensors: reachability, the aggregate problem flag and the bouncers."""

from __future__ import annotations

from collections.abc import Callable
from dataclasses import dataclass
from typing import Any

from homeassistant.components.binary_sensor import (
    BinarySensorDeviceClass,
    BinarySensorEntity,
    BinarySensorEntityDescription,
)
from homeassistant.core import HomeAssistant, callback
from homeassistant.helpers import device_registry as dr
from homeassistant.helpers import entity_registry as er
from homeassistant.helpers.entity_platform import AddEntitiesCallback

from .bouncers import BouncerStatus
from .const import BOUNCER_UNIQUE_ID_INFIX, DOMAIN
from .coordinator import CrowdSecConfigEntry, CrowdSecCoordinator, CrowdSecData
from .entity import CrowdSecEntity, bouncer_device_info


@dataclass(frozen=True, kw_only=True)
class CrowdSecBinarySensorDescription(BinarySensorEntityDescription):
    """Description with a value and an attribute function."""

    value_fn: Callable[[CrowdSecData], bool | None]
    attrs_fn: Callable[[CrowdSecData], dict[str, Any]] | None = None


BINARY_SENSORS: tuple[CrowdSecBinarySensorDescription, ...] = (
    CrowdSecBinarySensorDescription(
        key="reachable",
        translation_key="reachable",
        device_class=BinarySensorDeviceClass.CONNECTIVITY,
        value_fn=lambda data: data.reachable,
        attrs_fn=lambda data: {"errors": data.errors},
    ),
    CrowdSecBinarySensorDescription(
        key="problem",
        translation_key="problem",
        device_class=BinarySensorDeviceClass.PROBLEM,
        value_fn=lambda data: data.problem,
        attrs_fn=lambda data: {
            "reasons": data.problem_reasons,
            "problems": data.problems,
        },
    ),
)


async def async_setup_entry(
    hass: HomeAssistant,
    entry: CrowdSecConfigEntry,
    async_add_entities: AddEntitiesCallback,
) -> None:
    """Create the binary sensors of an instance.

    The bouncers are not known up front: one turns up when it first fetches
    decisions, so their entities are added as the coordinator finds them.
    """
    coordinator = entry.runtime_data
    # The instance's entities may not have been added yet on first setup.
    instance = dr.async_get(hass).async_get_or_create(
        config_entry_id=entry.entry_id,
        identifiers={(DOMAIN, entry.entry_id)},
    )
    _attach_bouncers_to_their_devices(hass, entry, instance.id)
    async_add_entities(
        CrowdSecBinarySensor(coordinator, entry, description)
        for description in BINARY_SENSORS
    )

    added: set[str] = set()

    @callback
    def _add_new_bouncers() -> None:
        data = coordinator.data
        if data is None:
            return
        new = [status.name for status in data.bouncers if status.name not in added]
        if not new:
            return
        added.update(new)
        async_add_entities(
            CrowdSecBouncerSensor(coordinator, entry, name, added, instance.id)
            for name in new
        )

    _add_new_bouncers()
    entry.async_on_unload(coordinator.async_add_listener(_add_new_bouncers))


def _attach_bouncers_to_their_devices(
    hass: HomeAssistant, entry: CrowdSecConfigEntry, instance_id: str
) -> None:
    """Move every known bouncer's entity onto the bouncer's own device.

    Up to 1.4.0 the bouncers hung off the instance's device. Home Assistant
    moves an entity to its new device when the entity is added — but a
    disabled bouncer never is, so it would stay behind with no device of its
    own to delete. Doing it here covers both; it changes nothing once done.
    """
    devices = dr.async_get(hass)
    entities = er.async_get(hass)
    prefix = f"{entry.entry_id}{BOUNCER_UNIQUE_ID_INFIX}"
    for item in er.async_entries_for_config_entry(entities, entry.entry_id):
        if item.domain != "binary_sensor" or not item.unique_id.startswith(prefix):
            continue
        info = bouncer_device_info(entry, item.unique_id[len(prefix) :], instance_id)
        # DeviceInfo was a TypedDict before it became a dataclass.
        device = devices.async_get_or_create(
            config_entry_id=entry.entry_id,
            **(info.as_dict() if hasattr(info, "as_dict") else info),
        )
        if item.device_id != device.id:
            entities.async_update_entity(item.entity_id, device_id=device.id)


class CrowdSecBinarySensor(CrowdSecEntity, BinarySensorEntity):
    """Reachability or aggregate problem flag of an instance."""

    entity_description: CrowdSecBinarySensorDescription

    @property
    def available(self) -> bool:
        """Deliberately always available.

        These two entities are the ones that *report* the outage — they must
        not go ``unavailable`` themselves when a scrape fails.
        """
        return self.coordinator.data is not None

    @property
    def is_on(self) -> bool | None:
        return self.entity_description.value_fn(self.data)

    @property
    def extra_state_attributes(self) -> dict[str, Any] | None:
        if self.entity_description.attrs_fn is None:
            return None
        return self.entity_description.attrs_fn(self.data)


class CrowdSecBouncerSensor(CrowdSecEntity, BinarySensorEntity):
    """Whether one bouncer still fetches decisions.

    On while it does, off once it has not asked for N intervals in a row,
    unknown until either is clear. Disabling the entity (or its device) is how
    a bouncer is ignored: the coordinator then leaves it out of the status and
    the counts. Deleting its device is how a removed bouncer is forgotten.
    """

    _attr_device_class = BinarySensorDeviceClass.RUNNING
    # The entity is the device's only one and goes by the device's name.
    _attr_name = None

    def __init__(
        self,
        coordinator: CrowdSecCoordinator,
        entry: CrowdSecConfigEntry,
        name: str,
        added: set[str],
        instance_id: str,
    ) -> None:
        super().__init__(
            coordinator,
            entry,
            BinarySensorEntityDescription(key=f"bouncer_{name}"),
            bouncer_device_info(entry, name, instance_id),
        )
        # The coordinator reads the bouncer's name back from this ID in the
        # entity registry.
        self._attr_unique_id = f"{entry.entry_id}{BOUNCER_UNIQUE_ID_INFIX}{name}"
        self._bouncer = name
        self._added = added

    @property
    def _status(self) -> BouncerStatus | None:
        data = self.coordinator.data
        if data is None:
            return None
        for status in data.bouncers:
            if status.name == self._bouncer:
                return status
        return None

    @property
    def available(self) -> bool:
        """Follows the metrics scrape, like every value read off it."""
        data = self.coordinator.data
        return data is not None and data.metrics_ok and self._status is not None

    @property
    def is_on(self) -> bool | None:
        status = self._status
        return None if status is None else status.active

    @property
    def extra_state_attributes(self) -> dict[str, Any] | None:
        status = self._status
        if status is None:
            return None
        values = status.as_dict()
        return {
            "queries_per_minute": values["queries_per_minute"],
            "last_query": values["last_query"],
            "idle_intervals": status.idle_cycles,
        }

    async def async_added_to_hass(self) -> None:
        await super().async_added_to_hass()
        self.coordinator.bouncer_entity_added(self._bouncer)

    async def async_will_remove_from_hass(self) -> None:
        """Let the platform add the bouncer again if it comes back.

        That is the case after the entity was deleted and the bouncer then
        queried again.
        """
        self._added.discard(self._bouncer)
        await super().async_will_remove_from_hass()
