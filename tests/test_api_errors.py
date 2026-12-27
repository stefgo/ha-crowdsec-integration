"""What the client makes of a rejected login and of an answer that is no JSON."""

from __future__ import annotations

import asyncio
import json

import pytest

pytest.importorskip("aiohttp")

from crowdsec_component import api
from crowdsec_component.api import (
    ENDPOINT_LAPI,
    CrowdSecAuthError,
    CrowdSecClient,
    CrowdSecConnectionError,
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

    async def json(self, content_type=None):
        return json.loads(self._body)


class FakeSession:
    """Answers every login with the current status and counts them."""

    def __init__(self) -> None:
        self.status = 403
        self.logins = 0

    def post(self, url, **kwargs):
        self.logins += 1
        body = '{"token": "t"}' if self.status == 200 else "no"
        return FakeResponse(self.status, body)

    def get(self, url, **kwargs):
        return FakeResponse(200, "<html>Please sign in</html>")

    def request(self, method, url, **kwargs):
        return FakeResponse(200, "<html>Please sign in</html>")


def build_client(session: FakeSession) -> CrowdSecClient:
    return CrowdSecClient(
        session=session,
        metrics_url="http://localhost:6060/metrics",
        lapi_url="http://localhost:8080",
        machine_id="hass",
        machine_password="secret",
        bouncer_api_key="key",
    )


def test_a_rejected_login_is_not_repeated_every_cycle(monkeypatch):
    now = 1000.0
    monkeypatch.setattr(api, "monotonic", lambda: now)
    session = FakeSession()

    async def scenario():
        nonlocal now
        client = build_client(session)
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


@pytest.mark.parametrize(
    "query",
    [
        lambda client: client.async_get_alerts(),
        lambda client: client.async_get_decisions(),
        lambda client: client.async_ban_ip("192.0.2.1"),
        lambda client: client.async_unban_ip("192.0.2.1"),
    ],
    ids=["alerts", "decisions", "ban", "unban"],
)
def test_a_web_page_counts_as_a_failed_query(query):
    """A proxy answers with its login page and HTTP 200."""

    async def scenario():
        session = FakeSession()
        session.status = 200
        with pytest.raises(CrowdSecConnectionError, match="did not return JSON"):
            await query(build_client(session))

    asyncio.run(scenario())
