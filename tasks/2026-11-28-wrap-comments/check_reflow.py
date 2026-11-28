"""Compare a deck before and after the comment wrap (tools/prettier-slidev.ts).

Usage: python3 check_reflow.py BEFORE.md AFTER.md

It prints whether the two are equal but for whitespace, the `> ` prefixes of
quote lines (which move with a wrap) and the angle brackets that Prettier
puts around a link's URL with parentheses (the same link in CommonMark);
whether each quote block's marker line and each pull quote are the same; and
whether each comment line that starts a block (a list, a heading, HTML) is
the same.
"""

import collections
import re
import sys


def norm(text: str) -> str:
    text = re.sub(r"^>[ \t]?", "", text, flags=re.M)
    text = re.sub(r"\]\(<([^>\s]*)>\)", r"](\1)", text)
    return re.sub(r"\s+", "", text)


def markers(text: str) -> list[str]:
    return re.findall(r"^>[ \t]*\[!.*$", text, flags=re.M)


def pull_quotes(text: str) -> list[str]:
    return re.findall(r"^>[ \t]*\[!quote[^\n]*(?:\n>[^\n]*)*", text, flags=re.M)


def block_starts(text: str) -> collections.Counter[str]:
    starts: collections.Counter[str] = collections.Counter()
    for comment in re.finditer(r"<!--([\s\S]*?)-->", text):
        for line in comment.group(1).split("\n"):
            stripped = line.lstrip("> ").rstrip()
            if re.match(r"([-+*]|\d+[.)])\s|#{1,6}\s|=+$|-{3,}$|<", stripped):
                starts[stripped[:50]] += 1
    return starts


def main() -> None:
    if len(sys.argv) != 3:
        print(__doc__)
        sys.exit(2)
    with open(sys.argv[1], encoding="utf-8") as file:
        before = file.read()
    with open(sys.argv[2], encoding="utf-8") as file:
        after = file.read()
    print("equal but whitespace, quote prefixes, link brackets:", norm(before) == norm(after))
    print("marker lines the same:", markers(before) == markers(after), len(markers(after)))
    print("pull quotes the same:", pull_quotes(before) == pull_quotes(after), len(pull_quotes(after)))
    print("block starts the same:", block_starts(before) == block_starts(after))


if __name__ == "__main__":
    main()
