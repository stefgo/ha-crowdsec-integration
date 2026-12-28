<!--
The hand-written part of the next release: what is new, why it matters, and
what an upgrade needs. It is placed above the list of commits in the GitHub
release and in CHANGELOG.md.

Write below this comment. Use "###" for headings -- "##" is the level of the
version itself. A release with nothing written here is refused. A beta from
dev keeps the text; the stable release from main empties this file again.

Nothing inside an HTML comment is published.
-->

### The sign-in dialog closes reliably

After a rejected login Home Assistant asks you to sign in again. Once CrowdSec
accepts the old login, that dialog closes by itself. It stayed open if another
error came in between, a timeout while CrowdSec restarted for example.
