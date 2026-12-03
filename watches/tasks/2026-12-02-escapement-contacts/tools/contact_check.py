#!/usr/bin/env python3
"""The escapement's two contacts over one tick window, as the model moves them.

    uv run tasks/2026-12-02-escapement-contacts/tools/contact_check.py   # in watches/

Reads this task's `inputs/design.json` (the design at commit 56eda00b), or the
file that `--design` names. Puts the escape wheel (as watch/shapes.ts
`escapeOutline` draws it), the pallet fork's outline and the impulse jewel (a
D, as watch/generate.ts draws it) where watch/model.ts puts them at 41
moments of the first tick window: the fork turns linearly from -bank to +bank
(`forkFlips`), the wheel holds for the first `unlock` of the window and then
turns one step linearly (`stepper`), and the balance swings as a cosine
(`balanceAngle`).

For each pair (the wheel and the fork, the jewel and the fork) it prints the
overlap in CSS px^2 (pixels, 20 to a CSS px; a flush contact rasterises as up
to about 0.2 px^2) and, where they do not overlap, the gap in CSS px. A gap
means that the two parts do not touch: no force can pass between them.

The frame: the escape arbor at the origin, the fork's pivot on +x, the
balance's arbor further along +x. Angles are screen degrees, clockwise.
"""

import argparse
import json
import math
import pathlib

import numpy as np
from PIL import Image, ImageDraw

TASK = pathlib.Path(__file__).resolve().parents[1]
SCALE = 20
ORIGIN = (-45.0, -60.0)
SIZE = (180 * SCALE, 120 * SCALE)
JEWEL_RADIUS = 6.0  # watch/generate.ts
JEWEL_FLAT_OFFSET = JEWEL_RADIUS / 3
Point = tuple[float, float]


def polar(radius: float, degrees: float, origin: Point = (0.0, 0.0)) -> Point:
    angle = math.radians(degrees)
    return origin[0] + radius * math.cos(angle), origin[1] + radius * math.sin(angle)


def quad(start: Point, control: Point, end: Point, steps: int = 24) -> list[Point]:
    fractions = (index / steps for index in range(1, steps + 1))
    return [
        (
            (1 - f) ** 2 * start[0] + 2 * (1 - f) * f * control[0] + f * f * end[0],
            (1 - f) ** 2 * start[1] + 2 * (1 - f) * f * control[1] + f * f * end[1],
        )
        for f in fractions
    ]


def wheel(escape: dict, phase: float) -> list[Point]:
    """The escape wheel about its arbor, its teeth at `phase`."""
    teeth, root, tip = escape["teeth"], escape["inner"], escape["outer"]
    tooth = -360 / teeth
    points = [polar(root, phase - 0.9 * tooth)]
    for index in range(teeth):
        at = phase + index * tooth
        points += quad(
            points[-1],
            polar(root + 2, at - 0.55 * tooth),
            polar(tip - 2, at - 0.22 * tooth),
        )
        points += [polar(tip, at), polar(root, at + 0.04 * tooth)]
        points += [polar(root, at + (0.04 + 0.01 * k) * tooth) for k in range(1, 7)]
    return points


def fork(outline: list[Point], pivot: float, angle: float) -> list[Point]:
    """The fork's outline about its pivot at (pivot, 0), turned `angle`."""
    turn = math.radians(angle)
    return [
        (
            pivot + along * math.cos(turn) - across * math.sin(turn),
            along * math.sin(turn) + across * math.cos(turn),
        )
        for along, across in outline
    ]


def jewel(balance: float, facing: float) -> list[Point]:
    """The impulse jewel, a D, its flat toward `facing`, `impulsePinRadius`
    from the balance's arbor at (balance, 0)."""
    centre = polar(15.0, facing, (balance, 0.0))
    half = math.degrees(math.acos(JEWEL_FLAT_OFFSET / JEWEL_RADIUS))
    arc = np.linspace(facing + half, facing + 360 - half, 90)
    return [polar(JEWEL_RADIUS, float(angle), centre) for angle in arc]


def mask(points: list[Point]) -> np.ndarray:
    image = Image.new("1", SIZE, 0)
    ImageDraw.Draw(image).polygon(
        [((x - ORIGIN[0]) * SCALE, (y - ORIGIN[1]) * SCALE) for x, y in points],
        fill=1,
    )
    return np.array(image)


def gap(first: list[Point], second: list[Point]) -> float:
    """The least distance between the two outlines (px)."""
    points = np.array(first)
    starts = np.array(second)
    ends = np.roll(starts, -1, axis=0)
    edge = ends - starts
    length2 = np.maximum((edge**2).sum(axis=1), 1e-12)
    offset = points[:, None, :] - starts[None, :, :]
    along = np.clip((offset * edge[None]).sum(axis=2) / length2[None], 0, 1)
    nearest = starts[None] + along[..., None] * edge[None]
    return float(np.sqrt(((points[:, None, :] - nearest) ** 2).sum(axis=2)).min())


def contact(first: list[Point], second: list[Point]) -> tuple[float, float]:
    """(overlap px^2, gap px): the gap is 0 where they overlap."""
    area = float((mask(first) & mask(second)).sum()) / SCALE**2
    return area, 0.0 if area > 0.2 else gap(first, second)


def main() -> None:
    parser = argparse.ArgumentParser()
    parser.add_argument(
        "--design", type=pathlib.Path, default=TASK / "inputs" / "design.json"
    )
    design = json.loads(parser.parse_args().design.read_text())
    timing = design["timing"]
    bank, unlock = timing["bank"], timing["unlock"]
    period, amplitude, pin_arc = timing["period"], timing["amplitude"], timing["pinArc"]
    escape = design["wheels"][-1]
    pivot = math.dist(design["fork"]["pivot"], escape["arbor"])
    balance = math.dist(design["balance"]["arbor"], escape["arbor"])
    heading = design["fork"]["heading"]
    phase = design["escapePhase"] - heading
    facing = design["balance"]["pinDirection"] - heading
    start = math.acos(pin_arc / amplitude) / (2 * math.pi) * period
    end = math.acos(-pin_arc / amplitude) / (2 * math.pi) * period
    print(
        f"fork pivot {pivot:.1f} px and balance {balance:.1f} px from the escape arbor;"
        f" window {start * 1000:.0f}-{end * 1000:.0f} ms of a {period:.0f} s period"
    )
    print(
        " u      ms   balance   fork   wheel | wheel-fork px^2  gap | jewel-fork px^2  gap"
    )
    for u in np.linspace(0, 1, 41):
        time = start + u * (end - start)
        swing = amplitude * math.cos(2 * math.pi * time / period)
        fork_angle = -bank + 2 * bank * u
        turned = escape["step"] * max(0.0, (u - unlock) / (1 - unlock))
        fork_outline = fork(design["fork"]["outline"], pivot, fork_angle)
        wheel_area, wheel_gap = contact(wheel(escape, phase + turned), fork_outline)
        jewel_area, jewel_gap = contact(jewel(balance, facing + swing), fork_outline)
        print(
            f"{u:.3f} {(time - start) * 1000:5.1f} {swing:+8.2f} {fork_angle:+6.2f}"
            f" {turned:+7.2f} | {wheel_area:14.2f} {wheel_gap:5.2f}"
            f" | {jewel_area:14.2f} {jewel_gap:5.2f}"
        )
    # Before the window, the fork stands at -bank while the jewel comes in.
    print("\nbefore the window: the fork at its bank")
    print(" balance | jewel-fork px^2  gap")
    for swing in np.linspace(90, pin_arc, 14):
        fork_outline = fork(design["fork"]["outline"], pivot, -bank)
        jewel_area, jewel_gap = contact(jewel(balance, facing + swing), fork_outline)
        print(f"{swing:+8.2f} | {jewel_area:14.2f} {jewel_gap:5.2f}")


if __name__ == "__main__":
    main()
