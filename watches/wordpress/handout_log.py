"""Print the requests for the handout, from a log downloaded from WordPress.com.

In watches/:  uv run wordpress/handout_log.py LOG.csv "2026-12-29 09:18"

It prints the requests at that time or later. Times are this computer's local time.
"""

import csv
import sys
from datetime import datetime
from pathlib import Path

log_file = Path(sys.argv[1])
since = datetime.fromisoformat(sys.argv[2]).astimezone()

# The handout's directory on the site, /decks/NAME/. The name is a secret.
handout = Path("../../stem-private/watches/handout-address.txt").read_text().strip()

with log_file.open(newline="") as log:
    for row in csv.DictReader(log):
        time = datetime.fromisoformat(row["date"]).astimezone()
        if row["request_url"].startswith(handout) and time >= since:
            print(
                time.strftime("%Y-%m-%d %H:%M:%S"),
                row["user_ip"],
                row["request_url"],
                row["http_user_agent"],
                sep="  ",
            )
