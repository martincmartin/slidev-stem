"""Split a catalog's OCR text into listings (each ends at a price) and print
the watch listings: those that mention a movement, Timex, quartz or jewels."""
import re, sys
PRICE = re.compile(r"\$\s?(\d{1,3}(?:[.,]\d{2})|\d{3,5})\b")
WATCH = re.compile(r"swiss|jewel|timex|quartz|analog|mainspring|self-wind|movement|watch", re.I)
NOT = re.compile(r"clock|music box|jewelry box|jewel box|earring|ring\b", re.I)
text = open(sys.argv[1], encoding="utf-8", errors="replace").read()
lines = [l.strip() for l in text.splitlines() if l.strip()]
block = []
for number, line in enumerate(lines):
    block.append(line)
    m = PRICE.search(line)
    if m:
        joined = " ".join(block)
        if WATCH.search(joined) and not NOT.search(joined):
            raw = m.group(1).replace(",", ".")
            price = float(raw) if "." in raw else int(raw) / 100
            print(f"{price:8.2f} | {joined[-260:]}")
        block = []
