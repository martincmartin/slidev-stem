"""Print a catalog's watch listings: OCR text split at each price, keeping a
listing that names a watch's movement or maker, with its price."""
import re, sys
PRICE = re.compile(r"\$\s?(\d{1,3}(?:[.,]\d{2})|\d{3,5})\b")
KIND = re.compile(r"swiss|jewel|timex|quartz|pin.lever|mainspring|self.wind|electronic|analog", re.I)
WATCH = re.compile(r"watch|wrist", re.I)
NOT = re.compile(r"clock|music|cheese|knife|army|sewing|doll|game|calculator|radio", re.I)
text = open(sys.argv[1], encoding="utf-8", errors="replace").read()
lines = [l.strip() for l in text.splitlines() if l.strip()]
block = []
for line in lines:
    block.append(line)
    m = PRICE.search(line)
    if not m:
        continue
    tail = " ".join(block[-6:])
    block = []
    if KIND.search(tail) and WATCH.search(tail) and not NOT.search(tail):
        raw = m.group(1).replace(",", ".")
        price = float(raw) if "." in raw else int(raw) / 100
        print(f"{price:7.2f} | {re.sub(r'\s+', ' ', tail)[-200:]}")
