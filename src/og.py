"""OG image + touch icon for The Claw: cabinet pink, a claw over a row of toys."""
import os, sys
from PIL import Image, ImageDraw, ImageFont
H = os.path.dirname(os.path.abspath(__file__)); OUT = os.environ.get("CLAW_OUT", "/home/claude/claw"); F = lambda n, s: ImageFont.truetype(f"{H}/ttf/{n}.ttf", int(s))
S = 2; W, HH = 1200 * S, 630 * S; im = Image.new("RGB", (W, HH), "#d4166a"); d = ImageDraw.Draw(im)
for yy in range(0, 630, 22):
    for xx in range(0, 1200, 22): d.ellipse((xx * S, yy * S, (xx + 4) * S, (yy + 4) * S), fill="#dc3a82")
def claw(cx, top, s, col, w):
    d.line((cx, 0, cx, top), fill="#2a0a3a", width=int(w * .5))
    for sg in (-1, 1): d.line((cx, top, cx + sg * 70 * s, top + 60 * s, cx + sg * 50 * s, top + 150 * s), fill=col, width=w, joint="curve")
    d.line((cx, top, cx, top + 110 * s), fill=col, width=w); d.ellipse((cx - 26 * s, top - 26 * s, cx + 26 * s, top + 26 * s), fill="#ffe14d", outline="#2a0a3a", width=int(w * .4))
claw(930 * S, 150 * S, S, "#e9eef2", 22 * S)
for i, col in enumerate(("#ffe14d", "#5ee6ff", "#9be37a")):
    cx = (800 + i * 130) * S; d.ellipse((cx - 62 * S, 470 * S, cx + 62 * S, 594 * S), fill=col, outline="#2a0a3a", width=8 * S); d.ellipse((cx - 26 * S, 510 * S, cx - 12 * S, 524 * S), fill="#2a0a3a"); d.ellipse((cx + 12 * S, 510 * S, cx + 26 * S, 524 * S), fill="#2a0a3a")
f = F("titan-one-latin-400-normal", 170 * S)
d.text((84 * S, 96 * S + 8 * S), "The", font=f, fill="#2a0a3a"); d.text((84 * S, 96 * S), "The", font=f, fill="#ffffff")
d.text((84 * S, 268 * S + 8 * S), "Claw", font=f, fill="#2a0a3a"); d.text((84 * S, 268 * S), "Claw", font=f, fill="#ffe14d")
m = F("ibm-plex-mono-latin-600-normal", 23 * S); n = sys.argv[1] if len(sys.argv) > 1 else ""
d.text((88 * S, 556 * S), "COLD.FYI DEEP DIVE NO. 47" + (f"  -  {n} SOURCES" if n else ""), font=m, fill="#ffffff")
im.resize((1200, 630), Image.LANCZOS).save(f"{OUT}/og.png")
ic = Image.new("RGB", (720, 720), "#d4166a"); d = ImageDraw.Draw(ic); S = 1
claw(360, 190, 2.6, "#ffffff", 46); ic.resize((180, 180), Image.LANCZOS).save(f"{OUT}/apple-touch-icon.png"); print("og ok")
