#!/usr/bin/env python3
"""Title / end cards for the Free API Compass demo video (1920x1080, dark theme)."""
from PIL import Image, ImageDraw, ImageFont

W, H = 1920, 1080
BG = (9, 9, 11)
GREEN = (16, 185, 129)
WHITE = (255, 255, 255)
GREY = (161, 161, 170)

def font(size, bold=False):
    path = "/usr/share/fonts/truetype/dejavu/DejaVuSans-Bold.ttf" if bold else "/usr/share/fonts/truetype/dejavu/DejaVuSans.ttf"
    return ImageFont.truetype(path, size)

def centered(draw, y, text, f, fill):
    w = draw.textlength(text, font=f)
    draw.text(((W - w) / 2, y), text, font=f, fill=fill)

def card(path, lines):
    img = Image.new("RGB", (W, H), BG)
    d = ImageDraw.Draw(img)
    d.rectangle([760, 300, 1160, 312], fill=GREEN)
    y = 360
    for text, f, fill in lines:
        centered(d, y, text, f, fill)
        y += f.size + 28
    img.save(path)

card("title.png", [
    ("FREE API COMPASS", font(104, True), GREEN),
    ("Find free APIs that are actually alive", font(48), WHITE),
    ("Live health checks  ·  Honest free tiers  ·  $0 to run", font(34), GREY),
    ("AWS Amplify Your Ideas  ·  #workplace-efficiency", font(34), GREY),
])
card("end.png", [
    ("FREE API COMPASS", font(96, True), GREEN),
    ("A directory that would rather show you", font(44), WHITE),
    ("a red badge than a stale promise.", font(44), WHITE),
    ("github.com/ajfaysal/free-api-compass", font(36), GREY),
    ("AWS Amplify Your Ideas  ·  #workplace-efficiency", font(36), GREY),
])
print("cards done")
