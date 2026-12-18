# Evidence

- `contact_sheet.sh`: downloads each candidate in `../PLAN.md` from its source,
  and makes `candidates.jpg`, a preview labelled with the numbers in the plan.
  Needs curl and ImageMagick.
- `candidates.jpg`: not in the repo (`.gitignore`), because most candidates are
  in copyright (`../PLAN.md`, "The rule"). Run the script to make it.
- `archive_fulltext.py`: searches the full text of the Internet Archive's
  scans, and says how to find the page of a hit. It found where the Waltham
  advertisement was printed (`../PLAN.md`, section 5).
- `commons_search.py`: searches Wikimedia Commons, or lists a category. For a
  file's licence and size, use
  `../../2026-12-11-womens-fashion/evidence/image_search.py commons-file`.
