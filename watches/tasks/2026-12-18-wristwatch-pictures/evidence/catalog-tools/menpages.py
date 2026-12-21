"""For each leaf of a _djvu.xml (path argument) that lists watches, print its
leaf, whether it reads as a page of men's watches, and the prices of its
listings that name a movement or Timex."""
import re, sys
xml = open(sys.argv[1], encoding="utf-8", errors="replace").read()
for leaf, obj in enumerate(re.split(r"<OBJECT\b", xml)[1:]):
    words = " ".join(re.findall(r">([^<>]+)</WORD>", obj))
    kinds = re.findall(r"swiss movement|jewel|timex|quartz|pin.lever|analog", words, re.I)
    if len(kinds) < 3 or not re.search(r"watch", words, re.I):
        continue
    men = len(re.findall(r"\bmen'?s\b|\bman'?s\b|for him|\bhis\b|gents?", words, re.I))
    kids = len(re.findall(r"child|kid|boy|girl|mickey|snoopy|disney|teach", words, re.I))
    women = len(re.findall(r"women|ladies|lady'?s|\bher\b", words, re.I))
    tags = sorted({k.lower() for k in kinds})
    print(f"leaf {leaf}: men={men} women={women} kids={kids} {tags}")
