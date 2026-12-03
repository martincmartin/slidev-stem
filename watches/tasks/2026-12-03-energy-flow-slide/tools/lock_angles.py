"""Angle between each locked tooth's locking face and its stone's locking face.

Run from watches/, on the design of commit 7c4245e5 (before this task):
    PYTHONPATH=art uv run python tasks/2026-12-03-energy-flow-slide/tools/lock_angles.py
"""
import math
import watch_design as wd

d = wd.LAYOUT.fork_pivot_distance
escape = (-d, 0.0)  # escape arbor, from the fork pivot (pallet_stone's frame)
pitch = 360 / wd.ESCAPE.teeth
for name, (corner_angle, bank) in wd.LOCKS.items():
    corner = wd.polar(wd.ESCAPE.tip_radius - wd.CLUB_TOOTH.rise, corner_angle, escape)
    foot = wd.polar(wd.ESCAPE.root_radius, corner_angle + wd.CLUB_TOOTH.foot * pitch, escape)
    tooth_dir = math.degrees(math.atan2(foot[1] - corner[1], foot[0] - corner[0]))
    # stone face: tangent to the circle about the pivot through the corner
    radial = math.degrees(math.atan2(corner[1], corner[0]))
    face_dir = radial + 90
    diff = (tooth_dir - face_dir + 90) % 180 - 90
    # wheel radial through the corner, and the tooth's lean from it
    wheel_radial = corner_angle + 180  # inward
    lean = (tooth_dir - wheel_radial + 90) % 180 - 90
    print(f"{name}: tooth face vs stone face {diff:+.1f} deg; tooth lean from radial {lean:+.1f} deg; face from wheel radial {(face_dir - wheel_radial + 90) % 180 - 90:+.1f}")
