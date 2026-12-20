# /// script
# requires-python = ">=3.12"
# dependencies = ["numpy", "pillow"]
# ///
"""Move a photo's subject down: crop its sides, add background above, crop below.

The added rows continue the photo's own top rows upward, with grain taken from a
plain patch of the photo, so the photo must have a plain, dark top edge.

Usage: uv run extend_top.py SOURCE OUTPUT LEFT WIDTH ADDED_ROWS
"""

import sys

import numpy as np
from PIL import Image, ImageFilter

TOP_ROWS = 8  # the rows that give the new background its colour
COLUMN_BLUR = 61  # columns, odd: no streaks run up from single pixels
GRAIN_BLUR = 14  # px: what is finer than this is grain
PLAIN_PATCH_LEFT = 0.6  # the plain background starts at this share of the width


def main() -> None:
    source, output = sys.argv[1], sys.argv[2]
    left, width, added_rows = (int(argument) for argument in sys.argv[3:6])
    image = Image.open(source).convert("RGB")
    image = image.crop((left, 0, left + width, image.height))
    photo = np.asarray(image).astype(float)

    top_colour = np.median(photo[:TOP_ROWS], axis=0)
    padded = np.pad(top_colour, ((COLUMN_BLUR // 2,) * 2, (0, 0)), mode="edge")
    kernel = np.ones(COLUMN_BLUR) / COLUMN_BLUR
    smooth = np.stack(
        [np.convolve(padded[:, channel], kernel, mode="valid") for channel in range(3)],
        axis=1,
    )

    blurred = np.asarray(image.filter(ImageFilter.GaussianBlur(GRAIN_BLUR)))
    patch = (photo - blurred)[:added_rows, int(width * PLAIN_PATCH_LEFT) :]
    repeats = width // patch.shape[1] + 1
    tiles = [patch if index % 2 else patch[:, ::-1] for index in range(repeats)]
    grain = np.concatenate(tiles, axis=1)[::-1, :width]

    result = np.vstack([smooth[None] + grain, photo[: photo.shape[0] - added_rows]])
    Image.fromarray(result.clip(0, 255).astype(np.uint8)).save(output, quality=88)


main()
