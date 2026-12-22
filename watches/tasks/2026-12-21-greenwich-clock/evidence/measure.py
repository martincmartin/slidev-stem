"""Gap to the globe and detail (edge pixels) of each clock mockup.

Run it from the talk's directory, after mockups.ts:
uv run python tasks/2026-12-21-greenwich-clock/evidence/measure.py
"""
import math
from pathlib import Path

import numpy as np
from PIL import Image

folder = Path(__file__).parent / "mockups"
GLOBE = (350.0, 304.0, 180.0)


def gap_circle(cx: float, cy: float, radius: float) -> float:
    return math.dist((cx, cy), GLOBE[:2]) - GLOBE[2] - radius


def gap_point(x: float, y: float) -> float:
    return math.dist((x, y), GLOBE[:2]) - GLOBE[2]


# slide px: each clock's outline (with half its 3 px stroke) and its label
gaps = {
    "now": gap_circle(92, 92, 65.5),
    "a": gap_circle(100, 100, 81.5),
    "b": min(gap_circle(100, 134, 81.5), gap_point(142.5, 239)),
    "b2": min(gap_circle(100, 134, 81.5), gap_point(142.5, 239)),
    "b3": min(gap_circle(100, 134, 81.5), gap_point(142.5, 239)),
    "c": min(gap_point(187.5, 195.5), gap_point(142.5, 219)),
    "d": gap_circle(94, 94, 71.5),
    "e": gap_circle(100, 124, 81.5),
}
heights = {"now": 131, "a": 163, "b": 218, "b2": 218, "b3": 218, "c": 205, "d": 143, "e": 194}


def edges(name: str) -> int:
    # the clock's region only, painted-out background elsewhere; the globe is
    # outside x < 182 and y < 250 for all but its far corner, so mask a box
    image = Image.open(folder / f"{name}-slide.png").convert("L")
    pixels = np.asarray(image, dtype=float)[: 2 * 250, : 2 * 190]
    gx = np.abs(np.diff(pixels, axis=1))[:-1, :]
    gy = np.abs(np.diff(pixels, axis=0))[:, :-1]
    return int(((gx + gy) > 40).sum())


base = edges("now")
for name in gaps:
    count = edges(name)
    print(f"{name:4} gap to globe {gaps[name]:5.1f} px  height {heights[name]:3} px  edge px {count:6}  x{count / base:4.2f}")
