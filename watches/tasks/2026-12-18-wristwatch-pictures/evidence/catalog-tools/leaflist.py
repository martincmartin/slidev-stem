"""Print the priced watch listings on given leaves of a _djvu.xml:
leaflist.py file.xml 255 256 ..."""
import re, sys
PRICE = re.compile(r"\$\s?(\d{1,3}(?:[.,]\d{2})|\d{3,5})\b")
KIND = re.compile(r"swiss|jewel|timex|quartz|pin.lever|mainspring|self.wind|electronic|analog|digital|LCD|LED", re.I)
xml = open(sys.argv[1], encoding="utf-8", errors="replace").read()
objects = re.split(r"<OBJECT\b", xml)[1:]
for leaf in map(int, sys.argv[2:]):
    lines = re.findall(r"<LINE>(.*?)</LINE>", objects[leaf], re.S)
    lines = [" ".join(re.findall(r">([^<>]+)</WORD>", l)) for l in lines]
    print(f"--- leaf {leaf}")
    block = []
    for line in lines:
        block.append(line)
        m = PRICE.search(line)
        if m:
            text = " ".join(block[-5:])
            block = []
            if KIND.search(text):
                print("  " + re.sub(r"\s+", " ", text)[-190:])
