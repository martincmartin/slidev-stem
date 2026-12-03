"""Estimate the escape wheel's recoil during unlocking, for a draw angle.

Run from watches/, on the design of commit 7c4245e5 (before this task):
    PYTHONPATH=art uv run python tasks/2026-12-03-energy-flow-slide/tools/draw_estimate.py
"""
import math
import watch_design as wd

d = wd.LAYOUT.fork_pivot_distance
escape = (-d, 0.0)
corner_r = wd.ESCAPE.tip_radius - wd.CLUB_TOOTH.rise
for name, (corner_angle, bank) in wd.LOCKS.items():
    corner = wd.polar(corner_r, corner_angle, escape)
    fork_r = math.hypot(*corner)
    # angle between the face's normal (radial about the fork pivot) and the
    # wheel's tangent at the corner
    normal = math.atan2(corner[1], corner[0])
    tangent = math.radians(corner_angle + 90)
    cos_phi = abs(math.cos(normal - tangent))
    for draw in (10, 12, 15):
        offset = fork_r * math.sin(math.radians(draw))  # push's miss of the pivot
        back_px = wd.STONE.lock * math.tan(math.radians(draw)) / cos_phi
        back_deg = math.degrees(back_px / corner_r)
        print(f"{name}: fork radius {fork_r:.1f} px; draw {draw} deg: push misses pivot by {offset:.1f} px, recoil {back_px:.2f} px = {back_deg:.2f} deg escape, {back_deg/2:.2f} deg fourth")
