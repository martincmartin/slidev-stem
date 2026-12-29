"""Prints each request for the handout, from the site's web server log, from a
local time until now. docs/handout.md, "Who opened it".

In watches/:  pnpm handout:log "2026-12-29 09:18"
"""

import json
import sys
from datetime import datetime
from pathlib import Path
from time import sleep, time
from urllib.error import HTTPError
from urllib.parse import urlencode
from urllib.request import Request, urlopen

from log_token import read_token

LOG = "https://public-api.wordpress.com/wpcom/v2/sites/martincmartin.com/hosting/logs"
SIX_HOURS = 6 * 60 * 60
MOST_ENTRIES = 10_000  # that WordPress.com gives in one answer


def download(start: int, end: int, tries: int = 5) -> list[dict[str, str]]:
    """The log's entries from `start` up to `end`, in Unix time, oldest first."""
    query = urlencode(
        {"start": start, "end": end, "sort_order": "asc", "page_size": MOST_ENTRIES}
    )
    request = Request(f"{LOG}?{query}", headers={"Authorization": f"Bearer {token}"})
    try:
        with urlopen(request) as reply:
            entries: list[dict[str, str]] = json.load(reply)["data"]["logs"]
    except HTTPError as error:
        # The log often answers with an error 500, and then works.
        if error.code != 500 or tries == 1:
            raise
        sleep(2)
        return download(start, end, tries - 1)
    if len(entries) == MOST_ENTRIES:
        raise SystemExit("Too many entries for one answer: ask for less than 6 hours.")
    return entries


since = int(datetime.fromisoformat(sys.argv[1]).timestamp())
now = int(time())
token = read_token()

# The handout's directory on the site, /decks/NAME/. The name is a secret.
handout = Path("../../stem-private/watches/handout-address.txt").read_text().strip()

for start in range(since, now, SIX_HOURS):
    for entry in download(start, min(start + SIX_HOURS, now)):
        if entry["request_url"].startswith(handout):
            print(
                datetime.fromisoformat(entry["date"]).astimezone().strftime("%F %T"),
                entry["user_ip"],
                entry["country_code"],
                entry["request_url"],
                entry["http_user_agent"],
                sep="  ",
            )
