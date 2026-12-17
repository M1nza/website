"""Generate the original atlas artwork and social preview with Pillow."""
from pathlib import Path
from math import sin, cos, exp, tau
from random import Random
from PIL import Image, ImageDraw, ImageFont

root = Path(__file__).resolve().parents[1]
output = root / 'public' / 'images'
output.mkdir(exist_ok=True)
mint = (111, 235, 191)
lilac = (193, 175, 240)
rng = Random(33)


def atlas_point(u, v):
    height = (
        0.69 * exp(-((u - 0.20 * sin(4 * v)) ** 2 * 4 + (v + .14) ** 2 * 2.4))
        + .46 * exp(-((u + .68) ** 2 * 11 + (v - .3) ** 2 * 4.3))
        + .09 * sin(8 * u - 5 * v) * cos(4 * v)
    )
    return (
        (378 + u * 254 + v * 87) * 2,
        (351 + v * 108 - height * 260 + u * 41) * 2,
    )


image = Image.new('RGBA', (1520, 1200))
draw = ImageDraw.Draw(image)
for curve in range(49):
    v = -1.18 + curve / 48 * 2.36
    for column in range(137):
        u = -1.12 + column / 137 * 2.24
        point = atlas_point(u, v)
        next_point = atlas_point(u + 2.24 / 137, v)
        fade = max(.04, (1 - abs(u) / 1.18)) ** .39
        shade = (cos((curve - 22) * tau / 54) + 1) / 2
        palette = lilac if (curve in (6, 13, 21, 30, 40, 45)) else mint
        draw.line((point, next_point), (*palette, round((85 + shade * 160) * fade)), width=3)
for column in range(23):
    u = -1.1 + column / 22 * 2.2
    pts = [atlas_point(u, -1.18 + i / 70 * 2.36) for i in range(71)]
    draw.line(pts, (*mint, 37), width=1)
for i in range(190):
    u, v = (rng.uniform(-1.1, 1.1), rng.uniform(-1.18, 1.18))
    x, y = atlas_point(u, v)
    r = rng.choice((1.5, 2, 2.8, 3.4))
    draw.ellipse((x-r, y-r, x+r, y+r), fill=(*(lilac if i % 9 == 0 else mint), rng.randint(75, 211)))
for u, v in ((-.70, -.06), (.34, -.30), (.77, .37)):
    x, y = atlas_point(u, v)
    draw.ellipse((x-9, y-9, x+9, y+9), outline=(*mint, 190), width=2)
    draw.ellipse((x-3, y-3, x+3, y+3), fill=(236, 253, 243, 255))
image.save(output / 'intelligence-atlas.webp', quality=86, method=6)

preview = Image.new('RGB', (1200, 630), '#0c151a')
preview.paste(image.resize((660, 521), Image.Resampling.LANCZOS), (526, 72), image.getchannel('A').resize((660, 521)))
layout = ImageDraw.Draw(preview)
font_dir = Path('C:/Windows/Fonts')
heading = ImageFont.truetype(str(font_dir / 'georgia.ttf'), 92)
italic = ImageFont.truetype(str(font_dir / 'georgiai.ttf'), 92)
body = ImageFont.truetype(str(font_dir / 'segoeui.ttf'), 25)
label = ImageFont.truetype(str(font_dir / 'segoeuib.ttf'), 24)
layout.rectangle((38, 38, 1162, 592), outline='#344749', width=2)
layout.text((83, 95), 'MINZA SADIQ', font=label, fill='#9fe9ca')
layout.text((76, 174), 'Intelligence,', font=heading, fill='#eef4ee')
layout.text((78, 280), 'engineered.', font=italic, fill='#9fe9ca')
layout.text((84, 466), 'AI Engineering  /  Data Science  /  Machine Learning', font=body, fill='#c0ceca')
layout.text((84, 515), 'Dubai, UAE', font=body, fill='#c0ceca')
preview.save(output / 'social-preview.png', optimize=True)

