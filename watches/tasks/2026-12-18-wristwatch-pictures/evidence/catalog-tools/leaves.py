"""Print the leaves (from 0) of an archive.org item's OCR (_djvu.xml on stdin)
that list watches: a leaf that says "watch" and names a movement or Timex."""
import re, sys
xml = sys.stdin.read()
objects = re.split(r"<OBJECT\b", xml)[1:]
hits = []
for leaf, obj in enumerate(objects):
    words = " ".join(re.findall(r">([^<>]+)</WORD>", obj))
    score = len(re.findall(r"swiss movement|jewel movement|\d+-jewel|timex|quartz|pin.lever|analog", words, re.I))
    if score >= 3 and re.search(r"watch", words, re.I) and re.search(r"\$\s?\d", words):
        hits.append(f"{leaf}:{score}")
print(" ".join(hits))
