"""Derive a jewel line and a jewel fill for each house palette from the pair
chosen in Ledger, and measure each against the gates that the plan proposes.

Run at the root of stem/, with the house's tools on the path:

    PYTHONPATH=tools uv run python tasks/2026-12-04-jewel-colours/tools/jewel_roles.py
"""

import derive_palette
import lib
from lib import Colour

# The user's choice in Ledger, 2026-12-04 (PLAN.md, "The options").
LEDGER_LINE = Colour.from_hex("#5D1429")
LEDGER_FILL = Colour.from_hex("#D5BBBE")


def main() -> None:
    ledger = lib.resolve(lib.palette_recipes("ledger"))
    paper = ledger["background"]
    line_light, line_chroma, line_hue = lib.lch(LEDGER_LINE)
    fill_light, fill_chroma, fill_hue = lib.lch(LEDGER_FILL)
    fill_on_paper = lib.contrast(LEDGER_FILL, paper)
    line_on_fill = lib.contrast(LEDGER_LINE, LEDGER_FILL)
    print(
        f"Ledger's pair: line {LEDGER_LINE} (L {line_light:.1f}, C {line_chroma:.1f}, "
        f"h {line_hue:.0f}), fill {LEDGER_FILL} (L {fill_light:.1f}, "
        f"C {fill_chroma:.1f}, h {fill_hue:.0f})"
    )
    print(
        f"  fill on the background {fill_on_paper:.2f}:1, line on the fill "
        f"{line_on_fill:.2f}:1\n"
    )
    print(
        "palette               paper  line     fill     fill/bg line/fill "
        "line/subj-wash dE(line,subject) cvd(line,subject) cvd(line,ink) "
        "second/fill fill vs subj-wash"
    )
    for name in lib.house_palettes():
        palette = lib.resolve(lib.palette_recipes(name))
        background = palette["background"]
        fill = derive_palette.at_contrast(
            background, fill_chroma, fill_hue, fill_on_paper
        )
        line = derive_palette.at_contrast(fill, line_chroma, line_hue, line_on_fill)
        print(
            f"{name:20s} {lib.paper_schema(palette):5s}  {line}  {fill}  "
            f"{lib.contrast(fill, background):6.2f}  {lib.contrast(line, fill):7.2f}  "
            f"{lib.contrast(line, palette['subject-wash']):13.2f}  "
            f"{lib.de76(line, palette['subject']):15.0f}  "
            f"{lib.cvd(line, palette['subject']):16.0f}  "
            f"{lib.cvd(line, palette['ink']):12.0f}  "
            f"{lib.contrast(palette['second'], fill):10.2f}  "
            f"{lib.contrast(fill, palette['subject-wash']):15.2f}"
        )


if __name__ == "__main__":
    main()
