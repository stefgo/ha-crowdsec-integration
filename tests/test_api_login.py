"""The machine login: how often a rejected one is repeated."""

from __future__ import annotations

import asyncio

import pytest

pytest.importorskip("aiohttp")

from crowdsec_component import api
from crowdsec_component.api import (
    ENDPOINT_LAPI,
    CrowdSecAuthError,
    CrowdSecClient,
)


class FakeResponse:
    def __init__(self, status: int, body: str) -> None:
        self.status = status
        self._body = body

    async def __aenter__(self):
        return self

    async def __aexit__(self, *exc) -> None:
        return None

    async def text(self) -> str:
        return self._body


class FakeSession:
    """Answers every login with the current status and counts them."""

    def __init__(self) -> None:
        self.status = 403
        self.logins = 0

    def post(self, url, **kwargs):
        self.logins += 1
        body = '{"token": "t"}' if self.status == 200 else "no"
        return FakeResponse(self.status, body)


def test_a_rejected_login_is_not_repeated_every_cycle(monkeypatch):
    now = 1000.0
    monkeypatch.setattr(api, "monotonic", lambda: now)
    session = FakeSession()

    async def scenario():
        nonlocal now
        client = CrowdSecClient(
            session=session,
            metrics_url="http://localhost:6060/metrics",
            lapi_url="http://localhost:8080",
            machine_id="hass",
            machine_password="secret",
        )
        for _ in range(5):
            with pytest.raises(CrowdSecAuthError, match="HTTP 403") as error:
                await client._async_token()
            assert error.value.endpoint == ENDPOINT_LAPI
        assert session.logins == 1

        session.status = 200
        now += api.LOGIN_RETRY_SECONDS
        assert await client._async_token() == "t"
        assert session.logins == 2

    asyncio.run(scenario())
