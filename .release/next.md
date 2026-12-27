<!--
The hand-written part of the next release: what is new, why it matters, and
what an upgrade needs. It is placed above the list of commits in the GitHub
release and in CHANGELOG.md.

Write below this comment. Use "###" for headings -- "##" is the level of the
version itself. A release with nothing written here is refused. A beta from
dev keeps the text; the stable release from main empties this file again.

Nothing inside an HTML comment is published.
-->

### A rejected login no longer looks like normal operation

If CrowdSec stopped accepting the login — the machine deleted, its password
changed — every entity stayed at its last good value and polling stopped, until
the integration was reloaded. Now **Status** turns on with the new reason
`login-rejected`, the values from the alerts become unavailable, and polling
goes on. Once the login works again, the integration recovers by itself within
about five minutes.

The same goes for an unexpected error during polling, which also used to leave
all values as they were: it is now reported as `update-failed`. A web page in
place of an answer, from a proxy for example, counts as a failed query.

**Reachable** stays on as long as the metrics endpoint answers. If you have an
alarm on it, add one on **Status**.

### Only administrators can ban and unban

The cards already required it; the actions `crowdsec.ban_ip` and
`crowdsec.unban_ip` did not, so any signed-in user could call them. Automations
keep working. **What to check:** a dashboard button that bans through a script
now works for administrators only.
