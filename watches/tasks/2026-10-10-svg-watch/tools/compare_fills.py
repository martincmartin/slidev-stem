import re, sys, math
def paths(file):
    s = open(file).read()
    classes = dict(re.findall(r'\.(c\d+)\{([^}]*)\}', s))
    out = []
    for cls, d in re.findall(r'<path class="(c\d+)" d="([^"]*)"', s):
        rule = classes[cls]
        loops, cur, x, y = [], None, 0, 0
        for cmd, body in re.findall(r'([MlcZz])([^MlcZz]*)', d):
            nums = list(map(float, body.split())) if body.strip() else []
            if cmd == 'M':
                x, y = nums[0], nums[1]; cur = [(x, y)]; loops.append(cur)
            elif cmd == 'l':
                for i in range(0, len(nums), 2):
                    x += nums[i]; y += nums[i+1]; cur.append((x, y))
        out.append((rule, loops))
    return out
def seg(p, a, b):
    (px, py), (ax, ay), (bx, by) = p, a, b
    dx, dy = bx-ax, by-ay; l = dx*dx+dy*dy
    t = 0 if l == 0 else max(0, min(1, ((px-ax)*dx+(py-ay)*dy)/l))
    return math.hypot(px-ax-t*dx, py-ay-t*dy)
def far(loops_a, loops_b):
    edges = [(l[i], l[(i+1) % len(l)]) for l in loops_b for i in range(len(l))]
    return max(min(seg(p, a, b) for a, b in edges) for l in loops_a for p in l)
old, new = paths(sys.argv[1]), paths(sys.argv[2])
fo = [p for p in old if not p[0].startswith('fill:none')]; fn = [p for p in new if not p[0].startswith('fill:none')]
print("paths old/new", len(old), len(new), "fills", len(fo), len(fn))
worst = 0
for (ro, lo), (rn, ln) in zip(fo, fn):
    assert ro == rn, (ro, rn)
    worst = max(worst, far(lo, ln), far(ln, lo))
print("fills: farthest point from the other file's outline: %.4f px" % worst)
pts = lambda ps: sum(len(l) for _, ls in ps for l in ls)
print("fill points old/new", pts(fo), pts(fn), "bytes old/new", len(open(sys.argv[1]).read()), len(open(sys.argv[2]).read()))
