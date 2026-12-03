"""The V between each locked tooth's locking face (its club's front) and its
stone's locking face, and how far the tooth's push misses the fork's pivot.

Run from watches/:
    PYTHONPATH=art uv run python tasks/2026-12-03-energy-flow-slide/tools/lock_v.py
"""

import math

import watch_design as wd

distance = wd.LAYOUT.fork_pivot_distance
escape = (-distance, 0.0)  # the escape arbor, from the fork's pivot
pitch = 360 / wd.ESCAPE.teeth
chin_out, chin_behind = wd.CLUB_TOOTH.chin(wd.ESCAPE)
for (name, (corner_angle, bank)), stone in zip(
    wd.LOCKS.items(), wd.fork_stones(distance), strict=True
):
    turn = math.radians(bank)

    def at_bank(point: tuple[float, float]) -> tuple[float, float]:
        return (
            point[0] * math.cos(turn) - point[1] * math.sin(turn),
            point[0] * math.sin(turn) + point[1] * math.cos(turn),
        )

    start, end = at_bank(stone.corners[0]), at_bank(stone.corners[3])
    face = math.degrees(math.atan2(end[1] - start[1], end[0] - start[0]))
    corner = wd.polar(wd.ESCAPE.outer - wd.CLUB_TOOTH.rise, corner_angle, escape)
    chin = wd.polar(
        wd.ESCAPE.inner + chin_out, corner_angle + chin_behind * pitch, escape
    )
    tooth = math.degrees(math.atan2(chin[1] - corner[1], chin[0] - corner[0]))
    v = (tooth - face + 90) % 180 - 90
    length = math.dist(start, end)
    normal = (-(end[1] - start[1]) / length, (end[0] - start[0]) / length)
    miss = abs(corner[0] * normal[1] - corner[1] * normal[0])
    print(f"{name}: V {abs(v):.1f} deg; the push misses the pivot by {miss:.2f} px")
