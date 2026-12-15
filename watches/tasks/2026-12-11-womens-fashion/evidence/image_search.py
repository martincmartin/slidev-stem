"""Find openly licensed photos, with each one's licence, size, author and date.

Run with a plain Python 3.12 or later; it uses the standard library only.

    python3 image_search.py commons-search "Cartier Tank" "Chanel J12"
    python3 image_search.py commons-category "Cartier wristwatches"
    python3 image_search.py commons-file "Cartier Tank Must, 2021.jpg"
    python3 image_search.py openverse "Fossil watch box" --page 2
    python3 image_search.py flickr https://www.flickr.com/photos/london/14474851198

`openverse` keeps only licences that let anyone copy and change the photo
(CC0, the Public Domain Mark, CC BY and CC BY-SA). `flickr` reads Flickr's own
oEmbed record, which is more current than Openverse's copy of the licence; its
sizes stop at 1024 px, and the original can be larger.
"""

import argparse
import html
import json
import re
import time
import urllib.error
import urllib.parse
import urllib.request
from collections.abc import Iterable

HEADERS = {"User-Agent": "image-licence-lookup/1.0 (research script; python-urllib)"}
TIMEOUT_SECONDS = 30
COMMONS_API = "https://commons.wikimedia.org/w/api.php"
COMMONS_FIELDS = "LicenseShortName|DateTimeOriginal|Artist|ImageDescription"
# Commons answers HTTP 429 to fast clients; Openverse and Flickr do not need it.
COMMONS_PAUSE_SECONDS = 3
OPENVERSE_LICENCES = "by,by-sa,cc0,pdm"


def fetch_json(url: str, pause_seconds: float = 0) -> object:
    """GET a JSON document; on HTTP 429, wait as the server asks and try again."""
    for attempt in range(6):
        time.sleep(pause_seconds)
        try:
            request = urllib.request.Request(url, headers=HEADERS)
            with urllib.request.urlopen(request, timeout=TIMEOUT_SECONDS) as response:
                return json.load(response)
        except urllib.error.HTTPError as error:
            if error.code != 429:
                raise
            time.sleep(int(error.headers.get("Retry-After") or 20 * (attempt + 1)))
    raise RuntimeError(f"still rate-limited after 6 tries: {url}")


def commons_query(params: dict[str, str | int]) -> dict[str, dict[str, object]]:
    """Run a Commons API query, and return its pages by page id."""
    url = (
        COMMONS_API
        + "?"
        + urllib.parse.urlencode({**params, "action": "query", "format": "json"})
    )
    result = fetch_json(url, COMMONS_PAUSE_SECONDS)
    assert isinstance(result, dict)
    return result.get("query", {}).get("pages", {}) or {}


def plain(value: str) -> str:
    """Commons metadata is HTML: return its text on one line."""
    return html.unescape(re.sub(r"<[^>]+>", "", value)).strip().replace("\n", " ")


def print_commons_files(pages: Iterable[dict[str, object]], long: bool) -> None:
    for page in pages:
        if "imageinfo" not in page:  # The API lists a name it cannot find as missing.
            print(f"== {page['title']}  NOT FOUND")
            continue
        info = page["imageinfo"][0]  # type: ignore[index]
        meta = info.get("extmetadata", {})

        def field(key: str, meta: dict[str, dict[str, str]] = meta) -> str:
            return plain(meta.get(key, {}).get("value", "") or "")

        title = str(page["title"]).removeprefix("File:")
        print(
            f"== {title}  {info['width']}x{info['height']}  {field('LicenseShortName')}"
        )
        if long:
            print(
                f"   by {field('Artist')[:60]} | date {field('DateTimeOriginal')[:30]}"
            )
            print(f"   {field('ImageDescription')[:400]}")


def file_fields(**params: str | int) -> dict[str, str | int]:
    return {
        **params,
        "prop": "imageinfo",
        "iiprop": "size|extmetadata",
        "iiextmetadatafilter": COMMONS_FIELDS,
    }


def commons_search(terms: list[str]) -> None:
    for term in terms:
        print("#####", term)
        pages = commons_query(
            file_fields(generator="search", gsrsearch=term, gsrnamespace=6, gsrlimit=30)
        )
        print_commons_files(pages.values(), long=False)


def commons_category(categories: list[str]) -> None:
    for category in categories:
        print("#####", category)
        url = (
            COMMONS_API
            + "?"
            + urllib.parse.urlencode(
                {
                    "action": "query",
                    "format": "json",
                    "list": "categorymembers",
                    "cmtitle": "Category:" + category,
                    "cmtype": "subcat",
                    "cmlimit": 100,
                }
            )
        )
        result = fetch_json(url, COMMONS_PAUSE_SECONDS)
        assert isinstance(result, dict)
        for member in result.get("query", {}).get("categorymembers", []):
            print("  SUBCAT", member["title"])
        pages = commons_query(
            file_fields(
                generator="categorymembers",
                gcmtitle="Category:" + category,
                gcmtype="file",
                gcmlimit=50,
            )
        )
        print_commons_files(pages.values(), long=False)


def commons_file(names: list[str]) -> None:
    pages = commons_query(
        file_fields(titles="|".join("File:" + name for name in names))
    )
    print_commons_files(pages.values(), long=True)


def openverse(terms: list[str], page: int) -> None:
    for term in terms:
        print("#####", term)
        query = {
            "q": term,
            "page_size": 20,
            "page": page,
            "license": OPENVERSE_LICENCES,
        }
        url = "https://api.openverse.org/v1/images/?" + urllib.parse.urlencode(query)
        try:
            result = fetch_json(url, pause_seconds=4)
        except urllib.error.HTTPError as error:
            print("  HTTP", error.code)
            continue
        assert isinstance(result, dict)
        for item in result.get("results", []):
            print(
                f"  {item['license']:6} {item.get('license_version') or '':4} "
                f"{item.get('width')}x{item.get('height')} {item['source']:10} "
                f"{(item.get('title') or '')[:60]:60} {item['foreign_landing_url']}"
            )


def flickr(pages: list[str]) -> None:
    for page in pages:
        query = {"url": page, "format": "json", "maxwidth": 6000, "maxheight": 6000}
        url = "https://www.flickr.com/services/oembed/?" + urllib.parse.urlencode(query)
        try:
            record = fetch_json(url, pause_seconds=1)
        except (urllib.error.URLError, json.JSONDecodeError) as error:
            print(f"NO RECORD ({error})  {page}")
            continue
        assert isinstance(record, dict)
        print(
            f"{record.get('license', '?'):40} {record.get('width')}x{record.get('height')} "
            f"{record.get('author_name', '')[:18]:18} {record.get('title', '')[:45]}"
        )
        print(f"    {page}  {record.get('url')}")


def main() -> None:
    parser = argparse.ArgumentParser(
        description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter
    )
    commands = parser.add_subparsers(dest="command", required=True)
    for name in ("commons-search", "commons-category", "commons-file", "flickr"):
        commands.add_parser(name).add_argument("items", nargs="+")
    openverse_parser = commands.add_parser("openverse")
    openverse_parser.add_argument("items", nargs="+")
    openverse_parser.add_argument("--page", type=int, default=1)
    arguments = parser.parse_args()
    match arguments.command:
        case "commons-search":
            commons_search(arguments.items)
        case "commons-category":
            commons_category(arguments.items)
        case "commons-file":
            commons_file(arguments.items)
        case "openverse":
            openverse(arguments.items, arguments.page)
        case "flickr":
            flickr(arguments.items)


if __name__ == "__main__":
    main()
