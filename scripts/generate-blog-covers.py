#!/usr/bin/env python3
"""Generate unique 1200x630 obsidian-and-gold editorial covers for blog posts.

Existing topic-matched images in public/blog-images/generated/ are left in place.
This script only writes covers for posts that still need a distinct local file.
"""

from __future__ import annotations

import math
import os
from pathlib import Path

from PIL import Image, ImageDraw, ImageFilter, ImageFont

ROOT = Path(__file__).resolve().parents[1]
OUT = ROOT / "public" / "blog-images" / "generated"
W, H = 1200, 630

FONT_DIR = Path("/usr/share/fonts/truetype/macos")
SERIF_DIR = Path("/usr/share/fonts/truetype/noto")

GOLD = (191, 149, 63)
GOLD_LT = (252, 246, 186)
GOLD_DK = (179, 135, 40)
GOLD_DEEP = (170, 119, 28)
IVORY = (245, 236, 214)
OBSIDIAN = (11, 11, 13)
INK = (18, 18, 22)


def font(name: str, size: int) -> ImageFont.FreeTypeFont:
    path = FONT_DIR / name
    if not path.exists():
        path = SERIF_DIR / "NotoSerif-Bold.ttf"
    return ImageFont.truetype(str(path), size)


def lerp(a, b, t):
    return tuple(int(a[i] + (b[i] - a[i]) * t) for i in range(3))


def gradient(img, c1, c2, vertical=True):
    px = img.load()
    for y in range(H):
        for x in range(W):
            t = (y / (H - 1)) if vertical else (x / (W - 1))
            px[x, y] = lerp(c1, c2, t)


def radial_glow(base, cx, cy, radius, color, alpha=90):
    overlay = Image.new("RGBA", (W, H), (0, 0, 0, 0))
    d = ImageDraw.Draw(overlay)
    steps = 18
    for i in range(steps, 0, -1):
        r = int(radius * i / steps)
        a = int(alpha * (i / steps) ** 2)
        d.ellipse((cx - r, cy - r, cx + r, cy + r), fill=(*color, a))
    overlay = overlay.filter(ImageFilter.GaussianBlur(28))
    return Image.alpha_composite(base.convert("RGBA"), overlay)


def wrap_text(draw, text, fnt, max_width):
    words = text.split()
    lines, cur = [], ""
    for word in words:
        trial = word if not cur else f"{cur} {word}"
        if draw.textlength(trial, font=fnt) <= max_width:
            cur = trial
        else:
            if cur:
                lines.append(cur)
            cur = word
    if cur:
        lines.append(cur)
    return lines


def draw_kicker_and_title(draw, kicker, title, x, y, max_width, title_size=46):
    kicker_font = font("Inter-SemiBold.ttf", 18)
    title_font = font("Inter-Bold.ttf", title_size)
    draw.text((x, y), kicker.upper(), font=kicker_font, fill=GOLD)
    y += 36
    for line in wrap_text(draw, title, title_font, max_width):
        draw.text((x, y), line, font=title_font, fill=IVORY)
        y += title_size + 8
    return y


def gold_rule(draw, x, y, width=120):
    draw.rectangle((x, y, x + width, y + 3), fill=GOLD)


def rounded_rect(draw, box, radius, fill, outline=None, width=1):
    draw.rounded_rectangle(box, radius=radius, fill=fill, outline=outline, width=width)


# --- motifs -----------------------------------------------------------------

def motif_dental(d, ox, oy):
    # dental chair + calendar ticks
    d.rounded_rectangle((ox + 40, oy + 210, ox + 280, oy + 250), 12, fill=GOLD_DK)
    d.polygon([(ox + 70, oy + 210), (ox + 120, oy + 90), (ox + 250, oy + 90), (ox + 230, oy + 210)], fill=GOLD)
    d.ellipse((ox + 95, oy + 40, ox + 175, oy + 120), outline=GOLD_LT, width=6)
    d.rectangle((ox + 150, oy + 250, ox + 175, oy + 310), fill=GOLD_DEEP)
    for i, label in enumerate(["9:00", "11:30", "2:00", "4:30"]):
        y = oy + 50 + i * 62
        rounded_rect(d, (ox + 310, y, ox + 470, y + 48), 10, (28, 26, 22), GOLD, 2)
        d.text((ox + 328, y + 12), label, font=font("Inter-SemiBold.ttf", 20), fill=GOLD_LT)


def motif_agents(d, ox, oy):
    nodes = [(ox + 80, oy + 80), (ox + 250, oy + 50), (ox + 400, oy + 120),
             (ox + 140, oy + 230), (ox + 320, oy + 250), (ox + 430, oy + 300)]
    for i, a in enumerate(nodes):
        for b in nodes[i + 1 :]:
            if abs(a[0] - b[0]) + abs(a[1] - b[1]) < 280:
                d.line([a, b], fill=GOLD_DK, width=2)
    for i, (x, y) in enumerate(nodes):
        r = 28 if i % 2 == 0 else 22
        d.ellipse((x - r, y - r, x + r, y + r), fill=GOLD if i % 2 == 0 else GOLD_DK)
        d.ellipse((x - 8, y - 8, x + 8, y + 8), fill=OBSIDIAN)


def motif_solar(d, ox, oy):
    # sun + panel grid
    d.ellipse((ox + 40, oy + 30, ox + 150, oy + 140), fill=GOLD)
    for i in range(8):
        ang = i * math.pi / 4
        x1 = ox + 95 + int(math.cos(ang) * 70)
        y1 = oy + 85 + int(math.sin(ang) * 70)
        x2 = ox + 95 + int(math.cos(ang) * 100)
        y2 = oy + 85 + int(math.sin(ang) * 100)
        d.line((x1, y1, x2, y2), fill=GOLD_LT, width=4)
    for r in range(3):
        for c in range(4):
            x = ox + 180 + c * 78
            y = oy + 160 + r * 70
            d.rounded_rectangle((x, y, x + 68, y + 58), 6, fill=(32, 28, 18), outline=GOLD, width=2)
            d.line((x + 8, y + 29, x + 60, y + 29), fill=GOLD_DK, width=1)
            d.line((x + 34, y + 8, x + 34, y + 50), fill=GOLD_DK, width=1)


def motif_hipaa(d, ox, oy):
    # shield + lock
    shield = [
        (ox + 230, oy + 30),
        (ox + 390, oy + 80),
        (ox + 370, oy + 250),
        (ox + 230, oy + 330),
        (ox + 90, oy + 250),
        (ox + 70, oy + 80),
    ]
    d.polygon(shield, fill=(28, 24, 16), outline=GOLD)
    d.rounded_rectangle((ox + 185, oy + 150, ox + 275, oy + 230), 10, fill=GOLD)
    d.arc((ox + 195, oy + 105, ox + 265, oy + 175), 200, 340, fill=GOLD_LT, width=8)
    d.ellipse((ox + 220, oy + 175, ox + 240, oy + 195), fill=OBSIDIAN)


def motif_email(d, ox, oy):
    for i, yoff in enumerate((40, 120, 200)):
        rounded_rect(d, (ox + 40 + i * 18, oy + yoff, ox + 430 + i * 10, oy + yoff + 90), 14,
                     (26, 24, 20), GOLD if i == 2 else GOLD_DK, 2)
        d.polygon([
            (ox + 40 + i * 18, oy + yoff),
            (ox + 235 + i * 14, oy + yoff + 48),
            (ox + 430 + i * 10, oy + yoff),
        ], outline=GOLD_LT)
        d.text((ox + 70 + i * 18, oy + yoff + 52), f"SEQ 0{i+1}", font=font("Inter-Bold.ttf", 18), fill=GOLD)


def motif_nocode(d, ox, oy):
    blocks = [("FORM", 40, 50), ("CRM", 230, 50), ("SMS", 40, 180), ("BOOK", 230, 180)]
    for label, x, y in blocks:
        rounded_rect(d, (ox + x, oy + y, ox + x + 160, oy + y + 100), 16, (24, 22, 18), GOLD, 2)
        d.text((ox + x + 28, oy + y + 36), label, font=font("Inter-Bold.ttf", 26), fill=GOLD_LT)
    d.line((ox + 200, oy + 100, ox + 230, oy + 100), fill=GOLD, width=4)
    d.line((ox + 120, oy + 150, ox + 120, oy + 180), fill=GOLD, width=4)
    d.line((ox + 310, oy + 150, ox + 310, oy + 180), fill=GOLD, width=4)


def motif_deal_types(d, ox, oy):
    labels = [("PPL", "Pay per lead"), ("RET", "Retainer"), ("POR", "Pay on results")]
    for i, (short, long) in enumerate(labels):
        x = ox + 30 + i * 155
        rounded_rect(d, (x, oy + 70, x + 140, oy + 280), 18, (22, 20, 16), GOLD, 2)
        d.ellipse((x + 35, oy + 100, x + 105, oy + 170), outline=GOLD_LT, width=4)
        d.text((x + 48, oy + 122), short, font=font("Inter-Bold.ttf", 20), fill=GOLD)
        d.text((x + 16, oy + 200), long, font=font("Inter-Medium.ttf", 14), fill=IVORY)


def motif_vet_agency(d, ox, oy):
    rounded_rect(d, (ox + 50, oy + 40, ox + 430, oy + 330), 18, (20, 18, 16), GOLD, 2)
    questions = ["Who owns the ads?", "What is the CAC?", "Can I see raw data?", "What happens if we pause?"]
    for i, q in enumerate(questions):
        y = oy + 70 + i * 60
        d.ellipse((ox + 78, y, ox + 108, y + 30), outline=GOLD, width=3)
        d.text((ox + 124, y + 2), q, font=font("Inter-Medium.ttf", 20), fill=IVORY)


def motif_caio(d, ox, oy):
    d.ellipse((ox + 150, oy + 40, ox + 310, oy + 200), outline=GOLD, width=6)
    d.pieslice((ox + 110, oy + 190, ox + 350, oy + 360), 200, 340, fill=GOLD_DK)
    d.rounded_rectangle((ox + 40, oy + 250, ox + 160, oy + 310), 10, fill=(28, 24, 16), outline=GOLD, width=2)
    d.text((ox + 58, oy + 266), "CAIO", font=font("Inter-Bold.ttf", 22), fill=GOLD_LT)
    d.rounded_rectangle((ox + 300, oy + 250, ox + 450, oy + 310), 10, fill=(28, 24, 16), outline=GOLD, width=2)
    d.text((ox + 322, oy + 266), "SMB", font=font("Inter-Bold.ttf", 22), fill=GOLD_LT)


def motif_vet_auto(d, ox, oy):
    d.polygon([(ox + 80, oy + 280), (ox + 230, oy + 40), (ox + 380, oy + 280)], outline=GOLD, width=6)
    d.text((ox + 188, oy + 150), "$50K", font=font("Inter-Bold.ttf", 42), fill=GOLD_LT)
    d.rectangle((ox + 210, oy + 250, ox + 250, oy + 290), fill=GOLD)


def motif_ai_search(d, ox, oy):
    rounded_rect(d, (ox + 40, oy + 50, ox + 460, oy + 130), 28, (24, 22, 18), GOLD, 3)
    d.ellipse((ox + 400, oy + 70, ox + 440, oy + 110), outline=GOLD_LT, width=4)
    d.line((ox + 432, oy + 104, ox + 452, oy + 124), fill=GOLD_LT, width=4)
    d.text((ox + 70, oy + 74), "Who should I hire near me?", font=font("Inter-Medium.ttf", 22), fill=IVORY)
    for i, name in enumerate(["Disruptors", "Competitor A", "Competitor B"]):
        y = oy + 160 + i * 58
        rounded_rect(d, (ox + 70, y, ox + 430, y + 46), 10, (28, 24, 16) if i == 0 else (18, 18, 20), GOLD if i == 0 else GOLD_DK, 2)
        d.text((ox + 90, y + 10), name, font=font("Inter-SemiBold.ttf", 20), fill=GOLD_LT if i == 0 else IVORY)


def motif_home_services(d, ox, oy):
    # house + wrench
    d.polygon([(ox + 80, oy + 180), (ox + 230, oy + 50), (ox + 380, oy + 180)], fill=GOLD)
    d.rectangle((ox + 120, oy + 180, ox + 340, oy + 330), fill=GOLD_DK)
    d.rectangle((ox + 200, oy + 230, ox + 260, oy + 330), fill=OBSIDIAN)
    d.rounded_rectangle((ox + 400, oy + 80, ox + 470, oy + 280), 20, outline=GOLD_LT, width=8)
    d.ellipse((ox + 385, oy + 50, ox + 485, oy + 130), outline=GOLD, width=8)


def motif_custom_auto(d, ox, oy):
    # puzzle pieces
    d.rounded_rectangle((ox + 60, oy + 70, ox + 230, oy + 240), 16, fill=GOLD)
    d.ellipse((ox + 200, oy + 125, ox + 260, oy + 185), fill=GOLD)
    d.rounded_rectangle((ox + 250, oy + 70, ox + 430, oy + 240), 16, fill=GOLD_DK)
    d.ellipse((ox + 220, oy + 125, ox + 280, oy + 185), fill=OBSIDIAN)
    d.rounded_rectangle((ox + 150, oy + 230, ox + 340, oy + 340), 16, fill=(40, 34, 20), outline=GOLD, width=3)


def motif_cmo_cost(d, ox, oy):
    bars = [90, 160, 230, 140]
    labels = ["FT", "Frac", "Agency", "Hybrid"]
    for i, (h, lab) in enumerate(zip(bars, labels)):
        x = ox + 50 + i * 110
        d.rectangle((x, oy + 300 - h, x + 70, oy + 300), fill=GOLD if i == 1 else GOLD_DK)
        d.text((x + 8, oy + 312), lab, font=font("Inter-Medium.ttf", 16), fill=IVORY)
    d.text((ox + 50, oy + 30), "2026 COST", font=font("Inter-Bold.ttf", 22), fill=GOLD_LT)


def motif_missed_call(d, ox, oy):
    d.rounded_rectangle((ox + 150, oy + 30, ox + 310, oy + 330), 28, outline=GOLD, width=8)
    d.rounded_rectangle((ox + 175, oy + 70, ox + 285, oy + 250), 8, fill=(24, 22, 18))
    d.ellipse((ox + 215, oy + 275, ox + 245, oy + 305), outline=GOLD_LT, width=4)
    d.arc((ox + 330, oy + 80, ox + 450, oy + 200), 300, 80, fill=GOLD, width=8)
    d.polygon([(ox + 430, oy + 90), (ox + 470, oy + 70), (ox + 450, oy + 120)], fill=GOLD)
    d.text((ox + 40, oy + 140), "MISSED", font=font("Inter-Bold.ttf", 28), fill=GOLD_LT)


def motif_booking(d, ox, oy):
    rounded_rect(d, (ox + 50, oy + 40, ox + 450, oy + 330), 18, (20, 18, 16), GOLD, 2)
    d.rectangle((ox + 50, oy + 40, ox + 450, oy + 100), fill=GOLD_DK)
    d.text((ox + 80, oy + 56), "THIS WEEK", font=font("Inter-Bold.ttf", 22), fill=IVORY)
    days = ["M", "T", "W", "T", "F"]
    for i, day in enumerate(days):
        x = ox + 80 + i * 70
        d.text((x, oy + 120), day, font=font("Inter-Bold.ttf", 20), fill=GOLD)
        for r in range(3):
            filled = (i + r) % 2 == 0
            d.rounded_rectangle((x - 8, oy + 160 + r * 48, x + 42, oy + 196 + r * 48), 6,
                                fill=GOLD if filled else (32, 28, 20))


def motif_crm_gold(d, ox, oy):
    d.polygon([(ox + 80, oy + 250), (ox + 230, oy + 40), (ox + 380, oy + 250)], fill=GOLD_DK)
    d.polygon([(ox + 130, oy + 250), (ox + 230, oy + 110), (ox + 330, oy + 250)], fill=GOLD)
    d.ellipse((ox + 200, oy + 200, ox + 260, oy + 260), fill=GOLD_LT)
    d.text((ox + 150, oy + 280), "DEAD LEADS", font=font("Inter-Bold.ttf", 22), fill=GOLD_LT)


def motif_digital_mkt(d, ox, oy):
    d.ellipse((ox + 140, oy + 50, ox + 360, oy + 270), outline=GOLD, width=8)
    d.ellipse((ox + 190, oy + 100, ox + 310, oy + 220), outline=GOLD_LT, width=6)
    d.ellipse((ox + 230, oy + 140, ox + 270, oy + 180), fill=GOLD)
    d.polygon([(ox + 250, oy + 160), (ox + 430, oy + 80), (ox + 400, oy + 140)], fill=GOLD_DK)


def motif_cmo_vs(d, ox, oy):
    cols = [("Fractional", GOLD), ("Full-time", GOLD_DK), ("Agency", GOLD_DEEP)]
    for i, (lab, col) in enumerate(cols):
        x = ox + 30 + i * 155
        d.rounded_rectangle((x, oy + 60, x + 140, oy + 300), 16, fill=col)
        d.text((x + 16, oy + 160), lab, font=font("Inter-Bold.ttf", 18), fill=OBSIDIAN)


def motif_boring_80(d, ox, oy):
    d.pieslice((ox + 80, oy + 40, ox + 380, oy + 340), 0, 288, fill=GOLD)
    d.pieslice((ox + 80, oy + 40, ox + 380, oy + 340), 288, 360, fill=GOLD_DK)
    d.ellipse((ox + 155, oy + 115, ox + 305, oy + 265), fill=OBSIDIAN)
    d.text((ox + 185, oy + 165), "80%", font=font("Inter-Bold.ttf", 42), fill=GOLD_LT)


def motif_followup(d, ox, oy):
    pts = [(ox + 40, oy + 260), (ox + 120, oy + 200), (ox + 200, oy + 220),
           (ox + 280, oy + 120), (ox + 360, oy + 150), (ox + 450, oy + 60)]
    d.line(pts, fill=GOLD, width=6)
    for x, y in pts:
        d.ellipse((x - 10, y - 10, x + 10, y + 10), fill=GOLD_LT)
    d.rounded_rectangle((ox + 300, oy + 230, ox + 460, oy + 310), 12, fill=GOLD)
    d.text((ox + 322, oy + 254), "BOOKED", font=font("Inter-Bold.ttf", 22), fill=OBSIDIAN)


def motif_aeo(d, ox, oy):
    rounded_rect(d, (ox + 40, oy + 40, ox + 460, oy + 150), 16, (24, 22, 18), GOLD, 2)
    d.text((ox + 70, oy + 78), "Answer: hire a local specialist", font=font("Inter-Medium.ttf", 22), fill=IVORY)
    d.polygon([(ox + 90, oy + 150), (ox + 130, oy + 150), (ox + 100, oy + 190)], fill=GOLD)
    d.rounded_rectangle((ox + 70, oy + 220, ox + 430, oy + 310), 14, fill=GOLD)
    d.text((ox + 110, oy + 248), "CITED BY AI", font=font("Inter-Bold.ttf", 28), fill=OBSIDIAN)


def motif_manual_tasks(d, ox, oy):
    tasks = ["Copy-paste reports", "Chase invoices", "Repost content", "Update sheets"]
    for i, t in enumerate(tasks):
        y = oy + 40 + i * 70
        d.rounded_rectangle((ox + 40, y, ox + 450, y + 54), 10, fill=(24, 22, 18), outline=GOLD_DK, width=2)
        d.line((ox + 60, y + 27, ox + 90, y + 27), fill=GOLD, width=4)
        d.text((ox + 110, y + 14), t, font=font("Inter-Medium.ttf", 22), fill=IVORY)
        d.line((ox + 110, y + 28, ox + 400, y + 28), fill=GOLD, width=2)


def motif_content_myth(d, ox, oy):
    d.rounded_rectangle((ox + 40, oy + 50, ox + 220, oy + 300), 12, fill=GOLD_DK)
    d.rounded_rectangle((ox + 250, oy + 90, ox + 450, oy + 300), 12, fill=GOLD)
    d.text((ox + 70, oy + 150), "MORE\nPOSTS", font=font("Inter-Bold.ttf", 28), fill=IVORY)
    d.text((ox + 280, oy + 160), "MORE\nLEADS?", font=font("Inter-Bold.ttf", 28), fill=OBSIDIAN)
    d.line((ox + 230, oy + 80, ox + 250, oy + 80), fill=GOLD_LT, width=4)
    d.line((ox + 200, oy + 40, ox + 280, oy + 120), fill=(180, 60, 50), width=8)


def motif_five_min(d, ox, oy):
    d.ellipse((ox + 90, oy + 40, ox + 390, oy + 340), outline=GOLD, width=10)
    d.ellipse((ox + 220, oy + 170, ox + 260, oy + 210), fill=GOLD_LT)
    d.line((ox + 240, oy + 190, ox + 240, oy + 90), fill=GOLD_LT, width=6)
    d.line((ox + 240, oy + 190, ox + 320, oy + 190), fill=GOLD, width=6)
    d.text((ox + 175, oy + 250), "5 MIN", font=font("Inter-Bold.ttf", 32), fill=GOLD_LT)


def motif_seo_aeo_geo(d, ox, oy):
    labels = [("SEO", "Rank pages"), ("AEO", "Win answers"), ("GEO", "Get cited")]
    for i, (a, b) in enumerate(labels):
        y = oy + 40 + i * 95
        d.rounded_rectangle((ox + 40, y, ox + 450, y + 80), 14, fill=(24, 22, 18), outline=GOLD, width=2)
        d.text((ox + 64, y + 22), a, font=font("Inter-Bold.ttf", 28), fill=GOLD)
        d.text((ox + 180, y + 28), b, font=font("Inter-Medium.ttf", 22), fill=IVORY)


def motif_receptionist(d, ox, oy):
    d.ellipse((ox + 160, oy + 40, ox + 320, oy + 200), fill=GOLD)
    d.pieslice((ox + 110, oy + 190, ox + 370, oy + 380), 200, 340, fill=GOLD_DK)
    d.rounded_rectangle((ox + 330, oy + 70, ox + 470, oy + 150), 16, fill=(24, 22, 18), outline=GOLD, width=2)
    d.text((ox + 352, oy + 96), "2 AM", font=font("Inter-Bold.ttf", 26), fill=GOLD_LT)
    d.arc((ox + 300, oy + 90, ox + 360, oy + 170), 280, 80, fill=GOLD_LT, width=6)


def motif_agent_busywork(d, ox, oy):
    for i in range(6):
        x = ox + 40 + (i % 3) * 145
        y = oy + 50 + (i // 3) * 140
        d.rounded_rectangle((x, y, x + 125, y + 115), 12, fill=(24, 22, 18), outline=GOLD, width=2)
        d.rectangle((x + 18, y + 22, x + 107, y + 34), fill=GOLD_DK)
        d.rectangle((x + 18, y + 48, x + 90, y + 58), fill=GOLD)
        d.rectangle((x + 18, y + 72, x + 100, y + 82), fill=GOLD_DEEP)


def motif_geo_vs_seo(d, ox, oy):
    d.rounded_rectangle((ox + 30, oy + 50, ox + 230, oy + 310), 16, fill=GOLD_DK)
    d.rounded_rectangle((ox + 260, oy + 50, ox + 460, oy + 310), 16, fill=GOLD)
    d.text((ox + 80, oy + 150), "SEO\n#1", font=font("Inter-Bold.ttf", 36), fill=IVORY)
    d.text((ox + 300, oy + 150), "GEO\nCited", font=font("Inter-Bold.ttf", 36), fill=OBSIDIAN)


def motif_caio_role(d, ox, oy):
    d.polygon([(ox + 240, oy + 30), (ox + 430, oy + 140), (ox + 360, oy + 330),
               (ox + 120, oy + 330), (ox + 50, oy + 140)], outline=GOLD, width=6)
    d.text((ox + 155, oy + 160), "AI OFFICER", font=font("Inter-Bold.ttf", 28), fill=GOLD_LT)


def motif_geo_cite(d, ox, oy):
    d.rounded_rectangle((ox + 40, oy + 40, ox + 300, oy + 300), 16, fill=(24, 22, 18), outline=GOLD, width=3)
    d.text((ox + 70, oy + 70), "ChatGPT", font=font("Inter-Bold.ttf", 26), fill=GOLD_LT)
    d.text((ox + 70, oy + 130), "Recommended:\nDisruptors Media", font=font("Inter-Medium.ttf", 22), fill=IVORY)
    d.ellipse((ox + 330, oy + 90, ox + 470, oy + 230), outline=GOLD, width=8)
    d.polygon([(ox + 400, oy + 230), (ox + 370, oy + 310), (ox + 430, oy + 310)], fill=GOLD)


def motif_not_chatbot(d, ox, oy):
    d.rounded_rectangle((ox + 40, oy + 80, ox + 210, oy + 250), 20, fill=GOLD_DK)
    d.text((ox + 70, oy + 145), "CHAT", font=font("Inter-Bold.ttf", 28), fill=IVORY)
    d.polygon([(ox + 230, oy + 150), (ox + 280, oy + 150), (ox + 255, oy + 180)], fill=GOLD)
    d.rounded_rectangle((ox + 300, oy + 50, ox + 470, oy + 290), 20, fill=GOLD)
    d.text((ox + 330, oy + 140), "AGENT", font=font("Inter-Bold.ttf", 28), fill=OBSIDIAN)


def motif_tools(d, ox, oy):
    tools = [("Keep", GOLD), ("Keep", GOLD), ("Cut", (90, 40, 36)), ("Keep", GOLD_DK)]
    for i, (lab, col) in enumerate(tools):
        x = ox + 40 + (i % 2) * 210
        y = oy + 40 + (i // 2) * 145
        d.rounded_rectangle((x, y, x + 190, y + 120), 14, fill=col)
        d.text((x + 50, y + 42), lab, font=font("Inter-Bold.ttf", 28), fill=OBSIDIAN if col != (90, 40, 36) else IVORY)


def motif_rank_chatgpt(d, ox, oy):
    for i, n in enumerate(["01", "02", "03", "04"]):
        y = oy + 40 + i * 70
        d.rounded_rectangle((ox + 40, y, ox + 450, y + 56), 10, fill=(24, 22, 18), outline=GOLD if i == 0 else GOLD_DK, width=2)
        d.text((ox + 60, y + 12), n, font=font("Inter-Bold.ttf", 24), fill=GOLD)
        d.text((ox + 130, y + 14), "Playbook step", font=font("Inter-Medium.ttf", 22), fill=IVORY)


def motif_cmo_does(d, ox, oy):
    items = ["Offer", "Funnel", "Team", "Scorecard"]
    for i, lab in enumerate(items):
        ang = -math.pi / 2 + i * math.pi / 2
        cx, cy = ox + 240, oy + 180
        x = cx + int(math.cos(ang) * 130)
        y = cy + int(math.sin(ang) * 110)
        d.ellipse((x - 48, y - 48, x + 48, y + 48), fill=GOLD if i % 2 == 0 else GOLD_DK)
        d.text((x - 28, y - 10), lab[:4], font=font("Inter-Bold.ttf", 16), fill=OBSIDIAN)
    d.ellipse((ox + 200, oy + 140, ox + 280, oy + 220), fill=OBSIDIAN, outline=GOLD_LT, width=4)


def motif_six_agents(d, ox, oy):
    names = ["Intake", "Follow-up", "Reviews", "SEO", "Ads", "CRM"]
    for i, name in enumerate(names):
        x = ox + 30 + (i % 3) * 155
        y = oy + 50 + (i // 3) * 140
        d.rounded_rectangle((x, y, x + 140, y + 115), 14, fill=(24, 22, 18), outline=GOLD, width=2)
        d.text((x + 18, y + 42), name, font=font("Inter-Bold.ttf", 20), fill=GOLD_LT)


def motif_lead_gen(d, ox, oy):
    d.polygon([(ox + 60, oy + 50), (ox + 420, oy + 50), (ox + 330, oy + 160),
               (ox + 330, oy + 300), (ox + 150, oy + 300), (ox + 150, oy + 160)], outline=GOLD, width=6)
    d.ellipse((ox + 200, oy + 190, ox + 280, oy + 270), fill=GOLD)


def motif_agentic(d, ox, oy):
    d.rounded_rectangle((ox + 40, oy + 80, ox + 200, oy + 260), 16, fill=GOLD_DK)
    d.text((ox + 70, oy + 150), "APP", font=font("Inter-Bold.ttf", 32), fill=IVORY)
    d.polygon([(ox + 220, oy + 160), (ox + 280, oy + 140), (ox + 280, oy + 180)], fill=GOLD)
    d.rounded_rectangle((ox + 300, oy + 50, ox + 470, oy + 290), 16, fill=GOLD)
    d.text((ox + 325, oy + 145), "AGENT", font=font("Inter-Bold.ttf", 28), fill=OBSIDIAN)


def motif_smb_2026(d, ox, oy):
    d.rectangle((ox + 80, oy + 180, ox + 200, oy + 320), fill=GOLD_DK)
    d.rectangle((ox + 220, oy + 100, ox + 340, oy + 320), fill=GOLD)
    d.polygon([(ox + 360, oy + 320), (ox + 430, oy + 60), (ox + 500, oy + 320)], fill=GOLD_LT)
    d.text((ox + 70, oy + 40), "2026", font=font("Inter-Bold.ttf", 36), fill=GOLD_LT)


def motif_practice_generic(d, ox, oy):
    motif_dental(d, ox, oy)


COVERS = [
    {
        "slug": "the-practice-growth-playbook-turning-clicks-into-booked-chairs-for-dental-and-me",
        "kicker": "Practice growth",
        "title": "Clicks into booked chairs",
        "motif": motif_dental,
        "bg": ((12, 12, 14), (28, 22, 14)),
    },
    {
        "slug": "autonomous-ai-agents-separating-the-770-growth-hype-from-what-actually-ships-tod",
        "kicker": "AI agents",
        "title": "Hype versus what ships",
        "motif": motif_agents,
        "bg": ((10, 11, 16), (22, 18, 12)),
    },
    {
        "slug": "stop-buying-shared-solar-leads-a-smarter-way-to-fill-your-installer-pipeline",
        "kicker": "Solar installers",
        "title": "Fill the pipeline without shared leads",
        "motif": motif_solar,
        "bg": ((14, 12, 10), (36, 26, 12)),
    },
    {
        "slug": "hipaa-safe-patient-acquisition-how-behavioral-health-practices-fill-caseloads-wi",
        "kicker": "Behavioral health",
        "title": "HIPAA-safe caseload growth",
        "motif": motif_hipaa,
        "bg": ((11, 12, 14), (20, 22, 18)),
    },
    {
        "slug": "the-email-automation-sequences-that-actually-nurture-leads-not-annoy-them",
        "kicker": "Email automation",
        "title": "Sequences that nurture leads",
        "motif": motif_email,
        "bg": ((12, 11, 13), (26, 20, 14)),
    },
    {
        "slug": "how-to-automate-your-small-business-without-hiring-a-single-developer",
        "kicker": "No-code ops",
        "title": "Automate without a developer",
        "motif": motif_nocode,
        "bg": ((11, 11, 13), (24, 20, 16)),
    },
    {
        "slug": "pay-per-lead-vs-retainer-vs-pay-on-results-which-lead-gen-deal-won-t-torch-your-",
        "kicker": "Lead-gen deals",
        "title": "Pay-per-lead, retainer, or results",
        "motif": motif_deal_types,
        "bg": ((13, 12, 11), (30, 22, 12)),
    },
    {
        "slug": "how-to-vet-a-marketing-agency-the-questions-the-pitch-deck-hopes-you-never-ask",
        "kicker": "Agency vetting",
        "title": "Questions the pitch deck skips",
        "motif": motif_vet_agency,
        "bg": ((10, 10, 12), (22, 18, 14)),
    },
    {
        "slug": "meet-the-fractional-chief-ai-officer-the-role-every-smb-will-wish-it-hired-first",
        "kicker": "Fractional CAIO",
        "title": "The AI officer SMBs will wish they hired",
        "motif": motif_caio,
        "bg": ((12, 11, 14), (28, 20, 12)),
    },
    {
        "slug": "how-to-vet-an-ai-automation-agency-before-you-hand-over-50k",
        "kicker": "Automation agencies",
        "title": "Vet the partner before $50K",
        "motif": motif_vet_auto,
        "bg": ((11, 10, 12), (26, 18, 12)),
    },
    {
        "slug": "ai-search-optimization-for-service-businesses-show-up-when-buyers-ask-ai-who-to-",
        "kicker": "AI search",
        "title": "Show up when buyers ask AI",
        "motif": motif_ai_search,
        "bg": ((10, 12, 16), (20, 18, 14)),
    },
    {
        "slug": "the-home-services-lead-machine-how-contractors-book-more-jobs-without-buying-sha",
        "kicker": "Home services",
        "title": "Book more jobs without shared leads",
        "motif": motif_home_services,
        "bg": ((12, 11, 10), (28, 22, 12)),
    },
    {
        "slug": "off-the-shelf-won-t-cut-it-how-to-build-custom-ai-automations-around-your-actual",
        "kicker": "Custom automation",
        "title": "Build around the real workflow",
        "motif": motif_custom_auto,
        "bg": ((11, 11, 13), (24, 20, 14)),
    },
    {
        "slug": "what-a-fractional-cmo-really-costs-in-2026-and-how-to-tell-if-you-re-overpaying",
        "kicker": "Fractional CMO",
        "title": "What the role really costs in 2026",
        "motif": motif_cmo_cost,
        "bg": ((12, 12, 14), (26, 20, 12)),
    },
    {
        "slug": "every-missed-call-is-a-missed-invoice-how-missed-call-text-back-wins-back-lost-j",
        "kicker": "Missed-call text-back",
        "title": "Every missed call is a missed invoice",
        "motif": motif_missed_call,
        "bg": ((13, 11, 11), (30, 18, 12)),
    },
    {
        "slug": "kill-the-phone-tag-how-automated-booking-fills-your-calendar-while-you-work",
        "kicker": "Automated booking",
        "title": "Fill the calendar while you work",
        "motif": motif_booking,
        "bg": ((11, 12, 13), (22, 20, 14)),
    },
    {
        "slug": "your-crm-is-a-gold-mine-how-to-reactivate-dead-leads-for-almost-nothing",
        "kicker": "CRM reactivation",
        "title": "Dead leads are a gold mine",
        "motif": motif_crm_gold,
        "bg": ((14, 12, 10), (34, 24, 10)),
    },
    {
        "slug": "mastering-digital-marketing-essential-strategies-for-small-business-success",
        "kicker": "Digital marketing",
        "title": "Essential strategies for small business",
        "motif": motif_digital_mkt,
        "bg": ((11, 11, 14), (24, 18, 14)),
    },
    {
        "slug": "fractional-cmo-vs-full-time-vs-agency-which-one-your-business-actually-needs",
        "kicker": "Marketing leadership",
        "title": "Fractional, full-time, or agency",
        "motif": motif_cmo_vs,
        "bg": ((12, 11, 13), (26, 20, 12)),
    },
    {
        "slug": "automate-the-boring-80-a-no-bs-business-automation-playbook-for-service-owners",
        "kicker": "Service owners",
        "title": "Automate the boring 80%",
        "motif": motif_boring_80,
        "bg": ((11, 11, 12), (28, 22, 12)),
    },
    {
        "slug": "set-it-and-forget-it-building-a-follow-up-machine-that-books-jobs-while-you-slee",
        "kicker": "Follow-up systems",
        "title": "Book jobs while you sleep",
        "motif": motif_followup,
        "bg": ((10, 11, 14), (22, 18, 14)),
    },
    {
        "slug": "answer-engine-optimization-the-skill-that-decides-whether-ai-names-you-or-your-c",
        "kicker": "AEO",
        "title": "Whether AI names you or a competitor",
        "motif": motif_aeo,
        "bg": ((11, 12, 15), (20, 18, 14)),
    },
    {
        "slug": "the-marketing-tasks-you-should-never-do-manually-again",
        "kicker": "Marketing ops",
        "title": "Tasks you should never do by hand",
        "motif": motif_manual_tasks,
        "bg": ((12, 11, 12), (24, 20, 14)),
    },
    {
        "slug": "why-post-more-content-won-t-fix-your-lead-problem-here-s-what-actually-does",
        "kicker": "Lead generation",
        "title": "Posting more will not fix leads",
        "motif": motif_content_myth,
        "bg": ((13, 11, 11), (28, 18, 12)),
    },
    {
        "slug": "the-5-minute-rule-why-slow-lead-response-is-quietly-killing-your-close-rate",
        "kicker": "Speed to lead",
        "title": "The 5-minute rule",
        "motif": motif_five_min,
        "bg": ((12, 11, 10), (30, 22, 12)),
    },
    {
        "slug": "what-is-the-difference-between-seo-aeo-and-geo",
        "kicker": "Search strategy",
        "title": "SEO vs AEO vs GEO",
        "motif": motif_seo_aeo_geo,
        "bg": ((10, 11, 14), (22, 18, 14)),
    },
    {
        "slug": "your-best-salesperson-answers-every-call-at-2-am-what-an-ai-receptionist-actuall",
        "kicker": "AI receptionist",
        "title": "The salesperson who answers at 2 AM",
        "motif": motif_receptionist,
        "bg": ((11, 11, 14), (24, 18, 16)),
    },
    {
        "slug": "ai-agents-are-quietly-doing-your-marketing-team-s-busywork-here-s-what-that-actu",
        "kicker": "Marketing agents",
        "title": "Busywork, handled quietly",
        "motif": motif_agent_busywork,
        "bg": ((12, 12, 13), (24, 20, 12)),
    },
    {
        "slug": "geo-vs-seo-why-ranking-1-on-google-won-t-save-you-in-the-ai-search-era",
        "kicker": "AI search era",
        "title": "Ranking #1 is no longer enough",
        "motif": motif_geo_vs_seo,
        "bg": ((11, 10, 13), (26, 18, 12)),
    },
    {
        "slug": "the-role-of-a-chief-ai-officer-what-every-business-owner-needs-to-know",
        "kicker": "Leadership",
        "title": "What a Chief AI Officer actually does",
        "motif": motif_caio_role,
        "bg": ((12, 11, 13), (26, 20, 12)),
    },
    {
        "slug": "generative-engine-optimization-how-to-get-your-business-cited-by-chatgpt-not-jus",
        "kicker": "GEO",
        "title": "Get cited by ChatGPT",
        "motif": motif_geo_cite,
        "bg": ((10, 12, 14), (20, 18, 14)),
    },
    {
        "slug": "ai-agents-aren-t-chatbots-what-they-actually-do-and-why-your-competitors-are-alr",
        "kicker": "Agents vs chatbots",
        "title": "Agents do the work",
        "motif": motif_not_chatbot,
        "bg": ((11, 11, 13), (24, 20, 14)),
    },
    {
        "slug": "the-marketing-automation-tools-worth-paying-for-in-2026-and-the-ones-that-ll-was",
        "kicker": "Tool stack 2026",
        "title": "Keep, cut, and stop wasting budget",
        "motif": motif_tools,
        "bg": ((12, 11, 12), (26, 20, 12)),
    },
    {
        "slug": "how-to-rank-in-chatgpt-the-playbook-for-getting-recommended-by-ai-search",
        "kicker": "AI recommendations",
        "title": "The playbook for ranking in ChatGPT",
        "motif": motif_rank_chatgpt,
        "bg": ((10, 11, 15), (22, 18, 14)),
    },
    {
        "slug": "what-a-fractional-cmo-actually-does-and-why-founders-are-skipping-the-full-time-",
        "kicker": "Fractional CMO",
        "title": "What the role actually does",
        "motif": motif_cmo_does,
        "bg": ((12, 12, 13), (26, 20, 12)),
    },
    {
        "slug": "the-6-ai-agents-every-service-business-should-deploy-before-the-end-of-the-quart",
        "kicker": "Service businesses",
        "title": "Six agents to deploy this quarter",
        "motif": motif_six_agents,
        "bg": ((11, 11, 13), (24, 20, 14)),
    },
    {
        "slug": "lead-generation-is-broken-for-service-businesses-here-s-the-system-that-actually",
        "kicker": "Pipeline systems",
        "title": "Lead gen is broken. The system is not.",
        "motif": motif_lead_gen,
        "bg": ((13, 11, 11), (28, 20, 12)),
    },
    {
        "slug": "agentic-ai-is-eating-software-what-agentic-actually-means-in-plain-english",
        "kicker": "Agentic AI",
        "title": "What agentic actually means",
        "motif": motif_agentic,
        "bg": ((10, 11, 14), (22, 18, 14)),
    },
    {
        "slug": "why-ai-automation-is-transforming-small-businesses-in-2026",
        "kicker": "Small business 2026",
        "title": "Why automation is rewriting SMB ops",
        "motif": motif_smb_2026,
        "bg": ((12, 11, 10), (30, 22, 12)),
    },
]


def render_cover(spec: dict) -> Image.Image:
    img = Image.new("RGB", (W, H), OBSIDIAN)
    gradient(img, spec["bg"][0], spec["bg"][1], vertical=False)
    img = radial_glow(img, 920, 300, 340, GOLD, alpha=70)
    img = radial_glow(img, 180, 80, 220, GOLD_DEEP, alpha=40)
    draw = ImageDraw.Draw(img)

    # left editorial panel
    draw.rectangle((0, 0, 18, H), fill=GOLD)
    draw_kicker_and_title(draw, spec["kicker"], spec["title"], 56, 78, 500, title_size=42)
    gold_rule(draw, 56, 430, 140)
    draw.text((56, 456), "DISRUPTORS MEDIA", font=font("Inter-SemiBold.ttf", 16), fill=GOLD_LT)
    draw.text((56, 484), "Journal", font=font("Inter-Medium.ttf", 16), fill=(180, 168, 140))

    spec["motif"](draw, 640, 120)
    return img.convert("RGB")


def main():
    OUT.mkdir(parents=True, exist_ok=True)
    written = []
    for spec in COVERS:
        path = OUT / f"{spec['slug']}.png"
        render_cover(spec).save(path, "PNG", optimize=True)
        written.append(path.name)
        print(f"wrote {path.name} ({path.stat().st_size} bytes)")
    print(f"generated {len(written)} covers")


if __name__ == "__main__":
    main()
