"""Generate the portfolio social card with Pillow."""

from pathlib import Path

from PIL import Image, ImageDraw, ImageFont

output = Path(__file__).resolve().parents[1] / "public" / "images" / "social-preview.png"
fonts = Path("C:/Windows/Fonts")
serif = ImageFont.truetype(str(fonts / "georgia.ttf"), 91)
title_font = ImageFont.truetype(str(fonts / "segoeuib.ttf"), 31)
body = ImageFont.truetype(str(fonts / "segoeui.ttf"), 24)
mono = ImageFont.truetype(str(fonts / "consola.ttf"), 16)
card_label = ImageFont.truetype(str(fonts / "segoeuib.ttf"), 21)

image = Image.new("RGB", (1200, 630), "#0c1519")
layout = ImageDraw.Draw(image)
layout.rounded_rectangle((34, 34, 1166, 596), radius=20, outline="#30464a", width=2)
layout.text((78, 109), "DUBAI, UAE", font=mono, fill="#a4eccb")
layout.text((70, 172), "Minza Sadiq", font=serif, fill="#edf4ee")
layout.text((78, 321), "Artificial Intelligence", font=title_font, fill="#a4eccb")
layout.text((78, 366), "& Data Science", font=title_font, fill="#a4eccb")
layout.line((78, 448, 572, 448), fill="#30464a", width=1)
layout.text((78, 476), "MSc Data Science · Heriot-Watt University", font=body, fill="#b5c8bf")

layout.rounded_rectangle((688, 98, 1113, 525), radius=15, fill="#142127", outline="#30464a", width=2)
for x in range(706, 1098, 18):
    for y in range(121, 510, 18):
        layout.ellipse((x, y, x + 1, y + 1), fill="#345549")
layout.text((727, 134), "SELECTED WORK", font=mono, fill="#a4eccb")
layout.line((745, 221, 745, 436), fill="#6e9385", width=2)
entries = [
    (222, "Agentic AI", "Document retrieval & verification", "#a4eccb"),
    (330, "Explainable ML", "Cardiovascular risk research", "#d2c1f3"),
    (436, "Applied NLP", "Review rating classification", "#a4eccb"),
]
for y, label, detail, color in entries:
    layout.ellipse((738, y - 7, 752, y + 7), fill=color)
    layout.text((775, y - 17), label, font=card_label, fill=color)
    layout.text((775, y + 18), detail, font=mono, fill="#b5c8bf")

image.save(output, optimize=True)

