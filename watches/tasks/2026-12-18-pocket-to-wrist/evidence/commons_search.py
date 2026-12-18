"""Search Wikimedia Commons for image files, or list a category's members.

Run with a plain Python 3.12 or later; it uses the standard library only.

    python3 -I commons_search.py "trench watch" "Category:Trench watches"

A plain argument is a full-text search of the File namespace, limited to
bitmaps. An argument that starts with "Category:" lists that category. Commons
answers HTTP 429 to fast clients, so each request waits, and retries with a
longer wait. For a file's licence, size and author, use
`../../2026-12-11-womens-fashion/evidence/image_search.py commons-file`.
"""

import json
import sys
import time
import urllib.error
import urllib.parse
import urllib.request

COMMONS_API = "https://commons.wikimedia.org/w/api.php"
HEADERS = {"User-Agent": "image-licence-lookup/1.0 (research script; python-urllib)"}
PAUSE_SECONDS = 4
TRIES = 6


def get(params: dict[str, str | int]) -> dict[str, object]:
    """GET a Commons API query; on HTTP 429 or a non-JSON answer, wait and retry."""
    url = COMMONS_API + "?" + urllib.parse.urlencode({**params, "format": "json"})
    for attempt in range(TRIES):
        time.sleep(PAUSE_SECONDS)
        try:
            request = urllib.request.Request(url, headers=HEADERS)
            with urllib.request.urlopen(request, timeout=30) as response:
                return json.load(response)
        except (urllib.error.HTTPError, json.JSONDecodeError):
            time.sleep(15 * (attempt + 1))
    raise RuntimeError(f"no answer after {TRIES} tries: {url}")


def titles(query: str) -> list[str]:
    if query.startswith("Category:"):
        result = get(
            {
                "action": "query",
                "list": "categorymembers",
                "cmtitle": query,
                "cmlimit": 60,
            }
        )
        members = result.get("query", {}).get("categorymembers", [])  # type: ignore[union-attr]
    else:
        result = get(
            {
                "action": "query",
                "list": "search",
                "srnamespace": 6,
                "srlimit": 15,
                "srsearch": query + " filetype:bitmap",
            }
        )
        members = result.get("query", {}).get("search", [])  # type: ignore[union-attr]
    return [member["title"] for member in members]


def main() -> None:
    for query in sys.argv[1:]:
        print("###", query)
        for title in titles(query):
            print("  ", title)


if __name__ == "__main__":
    main()
