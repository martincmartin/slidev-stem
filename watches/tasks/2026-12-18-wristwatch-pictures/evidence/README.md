# Evidence

- `contact_sheet.sh`: downloads each candidate in `../PLAN.md` from its source,
  and makes `candidates.jpg`, a preview labelled with the numbers in the plan.
  Needs curl, Python 3 and ImageMagick.
- `candidates.jpg`: not in the repo (`.gitignore`), because most candidates are
  in copyright (`../PLAN.md`, "The rule"). Run the script to make it.
- `periodpaper_search.py`: searches the dealer Period Paper's original magazine
  pages, and gives the size and URL of each photo.
- `extend_top.py`: moves the watch down in the Timex 100 photo: it adds
  background above, and crops the bottom and the sides.
- For Wikimedia Commons, and the Internet Archive's full text, use the tools in
  `../../2026-12-18-pocket-to-wrist/evidence/`.
- `quartz-prices-research.md`: the user's research on the prices of quartz and
  cheap mechanical watches, 1977–1987 (Argos and Houston Jewelry catalogs, the
  Swatch's launch), as the user gave it on 2026-12-20. Its prices are in the
  money of their time. `../PLAN.md`, section 18, converts them and says which
  pages were checked.
- `catalog-tools/`: the scripts that found the watch listings in the Sears
  Christmas catalogs' OCR on archive.org (section 18). `leaves.py` (the
  `_djvu.xml` on stdin) and `menpages.py` list the leaves with watches,
  `leaflist.py` and `watches.py` / `items.py` print the priced listings, and
  `fetch_leaves.sh` fetches the page images to read the prices.
