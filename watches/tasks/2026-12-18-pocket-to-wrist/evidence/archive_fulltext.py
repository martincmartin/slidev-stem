"""Search the full text of the Internet Archive's scanned books and periodicals.

Run with a plain Python 3.12 or later; it uses the standard library only.

    python3 -I archive_fulltext.py '"Wristlet Waltham"' '"Waltham wristlet"'

Each argument is one query; quote a phrase inside it. For each hit, it prints
the item's identifier, its title and the matching text, with the match in
{{{braces}}}. To find the page of a hit, search the item's OCR
(https://archive.org/download/<id>/<id>_djvu.xml): each <OBJECT> is one leaf, in
order from 0. A leaf as JPEG:
https://archive.org/download/<id>/<id>_jp2.zip/<id>_jp2%2F<id>_<leaf, 4 digits>.jp2&ext=jpg
"""

import json
import sys
import urllib.parse
import urllib.request

FTS_API = "https://be-api.us.archive.org/fts/v1/search"
HEADERS = {"User-Agent": "research-script/1.0 (python-urllib)"}
HITS = 30


def main() -> None:
    for query in sys.argv[1:]:
        url = FTS_API + "?" + urllib.parse.urlencode({"q": query, "size": HITS})
        request = urllib.request.Request(url, headers=HEADERS)
        with urllib.request.urlopen(request, timeout=60) as response:
            result = json.load(response)
        print("###", query, result["hits"]["total"])
        for hit in result["hits"]["hits"]:
            identifier = hit["_id"].split("|")[0]
            title = (hit["fields"].get("meta_title") or [""])[0]
            text = " … ".join(hit.get("highlight", {}).get("text", []))
            print(f"  {identifier} | {title[:60]} | {text[:160]}".replace("\n", " "))


if __name__ == "__main__":
    main()
