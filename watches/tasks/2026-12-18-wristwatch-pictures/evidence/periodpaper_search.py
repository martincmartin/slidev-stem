"""Search the dealer Period Paper's shop for original magazine pages.

Run with a plain Python 3.12 or later; it uses the standard library only.

    python3 -I periodpaper_search.py "gruen curvex" "hamilton wrist watch 1930"

The shop is a Shopify store, so it answers two JSON APIs: a search
(/search/suggest.json, 10 products a query at most) and a product's record
(/products/<handle>.json), whose images are the photos of the page, at the
largest size the shop has. For each hit, this prints the title, the handle, and
the size and URL of each photo.
"""

import json
import sys
import urllib.parse
import urllib.request

SHOP = "https://www.periodpaper.com"
HEADERS = {"User-Agent": "Mozilla/5.0 (research script; python-urllib)"}


def get(path: str) -> dict[str, object]:
    request = urllib.request.Request(SHOP + path, headers=HEADERS)
    with urllib.request.urlopen(request, timeout=30) as response:
        return json.load(response)


def main() -> None:
    for query in sys.argv[1:]:
        print("###", query)
        found = get(
            "/search/suggest.json?"
            + urllib.parse.urlencode(
                {"q": query, "resources[type]": "product", "resources[limit]": 10}
            )
        )
        for product in found["resources"]["results"]["products"]:  # type: ignore[index]
            handle = product["url"].split("?")[0].removeprefix("/products/")
            print(" ", product["title"])
            print("   ", handle)
            record = get(f"/products/{handle}.json")["product"]
            for image in record["images"]:  # type: ignore[index]
                print(f"    {image['width']}x{image['height']} {image['src'].split('?')[0]}")


if __name__ == "__main__":
    main()
