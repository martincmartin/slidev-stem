import sys
from PIL import Image, ImageDraw, ImageFont
S = sys.argv[1]
rows = [("Energy slide, unlock: the arrow on the jewel", "unlock", 1.5), ("Energy slide, impulse", "impulse", 1.0), ("Cover (the outline does not apply)", "cover", 1.15)]
cols = [("Crimson (2)", "c1", "line #7E1938  fill #E3D3D6"), ("Darker", "c2", "line #6E1630  fill #DCC7CA"), ("Darker + arrow outline", "c2h", "line #6E1630  fill #DCC7CA"), ("Darkest", "c3", "line #5D1429  fill #D5BBBE"), ("Darkest + arrow outline", "c3h", "line #5D1429  fill #D5BBBE")]
scaled = [[(lambda im: im.resize((int(im.width*k), int(im.height*k))))(Image.open(f"{S}/{r}-{c}.png").convert("RGB")) for _, c, _ in cols] for _, r, k in rows]
pad, head, label = 14, 62, 30
colw = [max(r[i].width for r in scaled) for i in range(len(cols))]
width = pad + sum(w + pad for w in colw)
height = head + sum(max(im.height for im in r) + label + pad for r in scaled) + pad
out = Image.new("RGB", (width, height), (250, 246, 240)); d = ImageDraw.Draw(out)
font = ImageFont.truetype("/System/Library/Fonts/Helvetica.ttc", 20); small = ImageFont.truetype("/System/Library/Fonts/Helvetica.ttc", 15)
x = pad
for i, (name, _, sub) in enumerate(cols):
    d.text((x, 8), name, fill=(40, 37, 32), font=font); d.text((x, 34), sub, fill=(115, 106, 96), font=small); x += colw[i] + pad
y = head
for (title, _, _), r in zip(rows, scaled):
    d.text((pad, y), title, fill=(115, 106, 96), font=font); y += label; x = pad
    for i, im in enumerate(r): out.paste(im, (x, y)); x += colw[i] + pad
    y += max(im.height for im in r) + pad
out.save(f"{S}/jewel-dark-crimson.png"); print(out.size)
