# Architecture

The integration is built around one rule: **data flows in one direction**, and
everything that can be tested without Home Assistant is kept out of the
framework's way.

```
api.py                     the only HTTP layer (Prometheus /metrics + LAPI)
  └── coordinator.py       one CrowdSecData per update cycle
        ├── metrics.py     Prometheus text → MetricSet
        ├── rates.py       counter deltas per minute
        ├── alerts.py      alert JSON → AlertSummary + rolling AlertCache
        ├── decisions.py   decisions + alerts → flat DecisionRecords
        └── timewindow.py  window splitting arithmetic
              └── CrowdSecData → sensor.py / binary_sensor.py
                              → websocket_api.py → the cards
                              → diagnostics.py
```

The middle block is deliberately free of Home Assistant imports. That is what
lets `tests/` run against it with nothing installed but pytest, and it is the
constraint to preserve when adding to it: anything that needs `hass` belongs in
the coordinator or above.

## Modules

| Path | Responsibility |
| --- | --- |
| `api.py` | The only HTTP layer. Two endpoints per instance: the Prometheus `/metrics` endpoint and the LAPI (`/v1/watchers/login`, `/v1/alerts`, `/v1/decisions`). Holds the LAPI JWT and renews it before expiry. Raises `CrowdSecAuthError` carrying the `ENDPOINT_*` that rejected — only `ENDPOINT_LAPI` means bad credentials and triggers reauth. |
| `coordinator.py` | A `DataUpdateCoordinator` producing one `CrowdSecData` dataclass per cycle. The three queries run through `asyncio.gather`, so their timeouts do not add up. Owns all cross-cycle state: `RateTracker` history, the `AlertCache`, seen alert IDs for ban events, the `BouncerTracker`, the `ProblemLog`, raw metrics for diagnostics. Reads the known and the ignored (disabled) bouncers off the entity registry at the start of every cycle. |
| `metrics.py` | Prometheus text parser → `MetricSet`. HA-free. |
| `rates.py` | Counter deltas per minute; discards the interval when `process_start_time_seconds` shows a restart. HA-free. |
| `bouncers.py` | Decision requests per bouncer from `cs_lapi_bouncer_requests_total` → `BouncerTracker` → `BouncerStatus` (active, rate, last query, idle cycles). Keeps known bouncers across restarts of CrowdSec. HA-free. |
| `problems.py` | `Problem` (severity, type, text, bouncer) and the `ProblemLog` that remembers `since` per problem. HA-free. |
| `alerts.py` | Alert JSON → `AlertSummary`, ban detection, alert IDs, plus the rolling `AlertCache`. HA-free. |
| `decisions.py` | Merges `/v1/decisions` with `/v1/alerts` into flat `DecisionRecord`s and parses Go durations. HA-free. |
| `timewindow.py` | Window splitting arithmetic for the truncation fallback. HA-free. |
| `validation.py` | Input checking (addresses, ban durations) shared by `services.py` and `websocket_api.py`. HA-free. |
| `entity.py` | `CrowdSecEntity` — binds every entity to the config entry's device, a bouncer's to its own device (`bouncer_device_info`). |
| `sensor.py`, `binary_sensor.py` | Description-driven platforms over `CrowdSecData`. The bouncer entities are added by a coordinator listener as bouncers turn up. |
| `websocket_api.py` | `crowdsec/decisions/list\|delete`, `crowdsec/instances`, `crowdsec/ip/lookup\|ban`. The cards read from here rather than from entity attributes — a ban table would blow past attribute size limits and land in the recorder. Admin-only; deletes are restricted to local-origin decisions. |
| `services.py`, `services.yaml` | `ban_ip`, `unban_ip`, `refresh`, all targeting a `config_entry_id`. The first two are admin-only, like the cards' commands. |
| `config_flow.py` | Setup, reauth, reconfigure, options. `build_unique_id()` is shared with `async_migrate_entry` in `__init__.py` (v1 → v2 added the machine ID). |
| `repairs.py` | Repair flows. `api.py` only sets flags (e.g. `decisions_need_bouncer_key`) and the coordinator raises the issue — that is what keeps `api.py` HA-free. |
| `diagnostics.py` | Redacted dump of entry, raw metrics and last cycle. |
| `const.py` | Constants and `INTEGRATION_VERSION`, read from `manifest.json`. Never add a second version constant. |

## Data flow

1. The coordinator's cycle fires and runs the three queries concurrently.
2. Each query result is parsed by its HA-free module into a value object.
3. Cross-cycle state is folded in: rates need the previous counters, alerts the
   cache, ban events the set of seen IDs.
4. One `CrowdSecData` is published. Entities read it, the WebSocket commands
   read it (except the two `ip/*` ones, which go to the LAPI live), diagnostics
   dumps it.
5. Ban events (`crowdsec_new_ban`) are fired for newly seen alert IDs — silent
   on the first cycle, capped at `MAX_BAN_EVENTS_PER_CYCLE` (25), with the
   remainder deferred to later cycles rather than dropped.

**Availability is per query, not per cycle.** `CrowdSecData` carries
`metrics_ok`, `alerts_ok` and `decisions_ok`, and every sensor description names
its source through `source_fn`, so a sensor goes `unavailable` only when *its*
query failed. Letting a stuttering alert route blank the counters of a
successful metrics scrape put gaps into the recorder for data that was never in
doubt. `reachable` therefore means "the instance answered at all"; a single
failed route surfaces through `errors` and the `problem` flag. `last_update`
keeps the strict condition (`not errors`), because that is what an automation
compares against to spot stale values.

## Design decisions

- **A rejected login does not stop the polling.** Raising
  `ConfigEntryAuthFailed` from a cycle makes Home Assistant schedule no further
  one, and every entity stays at its last good value. So only setup raises it;
  a running entry starts the reauth flow itself, reports `login-rejected` and
  keeps going. The client repeats a rejected login only every
  `LOGIN_RETRY_SECONDS`, so that it does not look like brute force. Whether the
  dialog is open is remembered across cycles (`_reauth_open`): another error may
  come between the rejection and the recovery that closes it.

- **Alerts are polled at two speeds.** Only every `alerts_full_interval`
  (default 300 s) does a cycle fetch the whole 24 h window; the others ask for
  the minutes since the last query and merge into the `AlertCache`. The
  aggregates are recomputed from the cache with the same `summarize_alerts`, so
  the evaluation is unchanged. `alerts_truncated` is remembered rather than
  recomputed: a truncated increment means alerts were missed, and only a full
  query can clear it.
- **An alert's decision `duration` is the time left, not the ban length.**
  CrowdSec computes it as `until - now` at the moment of the query, negative
  once the ban is over. The cache stamps every alert with its fetch time
  (`alerts.FETCHED_AT`), and `history_from_alerts` counts the expiry from
  there. Counting it from `created_at` put expired bans hours too early.
- **No LAPI pagination.** `/v1/alerts` silently truncates at `limit`. The client
  halves the window and re-queries, up to `MAX_WINDOW_SPLITS` (4) levels deep;
  still truncated means a repair issue and `alerts_truncated`.
- **The ban table is local-only, always.** The LAPI's `origins` filter is
  honoured on some versions and ignored on others, so `build_table(local_only=True)`
  filters again on this side, over both sources. `active_decisions` therefore
  comes from the `cs_active_decisions` metric rather than the list length —
  counting a filtered list would silently drop CAPI and blocklist bans. The
  table is capped at `MAX_DECISION_ROWS`.
- **The lookup is not the table.** `crowdsec/ip/lookup` queries `/v1/decisions`
  with `ip=`/`range=` plus `contains=true`, which is what finds a *range*
  covering the address — the one thing the table structurally cannot show. It
  covers every origin: the table lists what can be acted on, the lookup answers
  whether an address is blocked at all.
- **The delete guard asks the LAPI, not the table.** A purely central address is
  absent from the local-only table, so a table-based check would never fire
  while the lookup card happily offers the unban. The by-id path keeps a table
  check as a safety net; the LAPI cannot look a decision up by id. Without a
  bouncer key the lookup has nothing to show, and the guard refuses
  (`decisions_unavailable`) rather than letting the delete through unchecked.
- **The cards unban an address by ID, the service by value.** The card's
  "remove all decisions for this address" deletes the IDs from
  `IpReport.own_local_ids()` one by one: local, active, naming the address
  itself. Deleting by value would take a CAPI decision for the same address
  with it, and a covering range is a row of its own. The `unban_ip` service
  keeps its documented meaning and deletes by `value=` — the delete route
  knows `scopes` but refuses `scope` outright.
- **After a ban or an unban only the table is re-read.**
  `async_refresh_decisions` fetches the decision list, rebuilds the table from
  it and the cached alerts and publishes it with `async_set_updated_data`.
  `async_request_refresh` is debounced, so a second click within its cooldown
  answered with the row it had just removed; a full cycle would also count as
  an interval for every idle and silence counter.
- **The decision list is read with the bouncer key, never the machine token.**
  CrowdSec routes `GET /v1/decisions` through its API-key middleware in every
  version; machines may only delete there. Asking with the token earns a 403,
  a needless re-login and an "API key not found" line in the CrowdSec log per
  cycle (#33). Without a key nothing is sent: `decisions_need_bouncer_key`
  raises the repair and the `cs_active_decisions` metric supplies the count.
  A 404 with the key is normal on some versions and means an empty list.
- **Bouncers are counted per bouncer, not via the route metric.**
  `cs_lapi_route_requests_total` counts the integration's own `/v1/decisions`
  query like a bouncer's, so the sum never fell to zero while Home Assistant
  ran, and it hid one stopped bouncer behind another. `cs_lapi_bouncer_requests_total`
  only sees requests made with a bouncer key. Whether CrowdSec counts per
  client is read off that metric *or* `cs_lapi_machine_requests_total` — the
  integration's own login puts the latter there every cycle, while the former
  is missing until some bouncer has queried since the start.
- **A known bouncer is never dropped for a missing counter.** Prometheus only
  creates a label on its first request, so after a restart of CrowdSec the
  broken bouncer is exactly the one without a counter. The entity registry is
  the memory across restarts of Home Assistant; disabling an entity is the
  way to ignore a bouncer, and a deleted entity forgets it.
- **A bouncer is a device of its own**, connected via the instance's device.
  A pruned bouncer cannot be told from a stopped one — the LAPI has no bouncer
  list for a machine — so forgetting it is the user's call, and a device's
  *Delete* is where Home Assistant offers that. `async_remove_config_entry_device`
  refuses the instance's device and a bouncer that still queries (it would be
  back on the next cycle); otherwise `forget_bouncer` drops it from the tracker
  and removes its entity before any cycle can read it back off the registry.
  The device is named `<instance> Bouncer <name>` and the entity takes that
  name, so entity IDs and names are those the entities had on the instance's
  device. The binary sensor platform moves existing registry entries onto their
  device at setup, because a disabled bouncer is never added and Home Assistant
  would not move it otherwise.
- **The summed fallback orders its queries.** At `prometheus.level:
  aggregated` only the route sum exists, and the client counts its own decision
  requests (`decision_requests`) to subtract them. That only works if each own
  request lies clearly before or after a scrape, so in this mode the decision
  query runs after the scrape instead of alongside it. Route sum and own count
  are tracked as two counters — their difference could step backwards and make
  `RateTracker` discard the whole interval.
- **`problems` keys on type and bouncer, not on the text.** The texts carry
  numbers that change every cycle; `since` must not start over because of that.
  `reasons` keeps its old shape for existing automations.
- **The user agent is fixed.** CrowdSec parses it as the machine's version and
  requires exactly `name/version`; Home Assistant's composite UA causes a 401 on
  login. Hence `USER_AGENT` in `const.py`.
- **Card registration is per Home Assistant run**, not per entry
  (`CARD_REGISTERED` in `hass.data`). The static path is registered once and the
  JS URL carries `?v=<version>` for cache busting; a missing build only logs a
  warning, so everything except the card still works.

## The cards

Two elements in **one bundle**: `crowdsec-bans-card.ts` is the rollup entry
point and imports `ip-lookup-card.ts`, so both are defined by the single file
the integration serves. A third card means importing it there too, plus a
`window.customCards` entry.

| Path | Responsibility |
| --- | --- |
| `card/src/api.ts` | WebSocket calls, including the paging of `fetchAllDecisions`. |
| `card/src/filters.ts` | Search, filter and sort over the decision list. |
| `card/src/table.ts` | The decision table both cards render — same columns, cells and action column; each card keeps its own frame around it. |
| `card/src/styles.ts` | The visual vocabulary both cards share. A new card belongs on `sharedStyles`; writing its own set is how the two drifted apart the first time. |
| `card/src/localize.ts` | DE/EN strings. |
| `card/src/editor.ts`, `ip-lookup-editor.ts` | The visual editors. |

`filters.ts`, `localize.ts`, `api.ts` and `format.ts` are what vitest covers;
the elements themselves have no unit tests, since the card setup has no DOM
environment — `npm --prefix card run typecheck` is what guards them.

Rollup writes straight into `custom_components/crowdsec/www/`. The built file is
**not committed**: HACS installs get it from the release zip.
