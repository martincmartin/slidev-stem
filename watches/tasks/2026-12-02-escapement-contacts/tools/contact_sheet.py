#!/usr/bin/env python3
"""Tile the frames of art/escapement-frames.ts into one PNG, each labelled.

    uv run python -I tasks/2026-12-02-escapement-contacts/tools/contact_sheet.py \
        FRAMES_DIR OUT.png [--columns 3] [--crop LEFT,TOP,RIGHT,BOTTOM]

Reads FRAMES_DIR/frames.json. `--crop` is a box in the frames' pixels.
"""

import argparse
import json
import pathlib

from PIL import Image, ImageDraw


def main() -> None:
    parser = argparse.ArgumentParser()
    parser.add_argument("frames", type=pathlib.Path)
    parser.add_argument("out", type=pathlib.Path)
    parser.add_argument("--columns", type=int, default=3)
    parser.add_argument("--crop", default=None)
    parser.add_argument("--width", type=int, default=700)
    arguments = parser.parse_args()
    listed = json.loads((arguments.frames / "frames.json").read_text())
    tiles = []
    for entry in listed:
        image = Image.open(arguments.frames / entry["name"]).convert("RGB")
        if arguments.crop:
            box = tuple(int(value) for value in arguments.crop.split(","))
            image = image.crop(box)
        height = round(image.height * arguments.width / image.width)
        image = image.resize((arguments.width, height), Image.Resampling.LANCZOS)
        ImageDraw.Draw(image).text(
            (8, 6),
            f"{entry['time'] * 1000:.1f} ms  balance {entry['swing']:+.1f}",
            fill=(0, 0, 0),
        )
        tiles.append(image)
    columns = arguments.columns
    rows = (len(tiles) + columns - 1) // columns
    width, height = tiles[0].size
    sheet = Image.new("RGB", (columns * width, rows * height), "white")
    for index, tile in enumerate(tiles):
        sheet.paste(tile, ((index % columns) * width, (index // columns) * height))
    sheet.save(arguments.out)


if __name__ == "__main__":
    main()
