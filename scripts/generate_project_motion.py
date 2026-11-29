"""Render the three illustrated project loops with Pillow."""
from functools import lru_cache
from pathlib import Path

from PIL import Image, ImageDraw, ImageFont

ASSETS = Path(__file__).resolve().parents[1] / "assets"
FONT_DIR = Path("/usr/share/fonts/truetype/dejavu")
WIDTH, HEIGHT = 600, 216
FRAMES = 48
BACKGROUND = "#0d1117"
PANEL = "#131b26"
BORDER = "#2a3849"
TEXT = "#eef3f9"
MUTED = "#9aabbe"


@lru_cache
def font(size, bold=False):
    filename = "DejaVuSansMono-Bold.ttf" if bold else "DejaVuSansMono.ttf"
    return ImageFont.truetype(str(FONT_DIR / filename), size)


def canvas(label, accent):
    image = Image.new("RGB", (WIDTH, HEIGHT), BACKGROUND)
    draw = ImageDraw.Draw(image)
    draw.rounded_rectangle((1, 1, WIDTH - 2, HEIGHT - 2), 17, fill=PANEL, outline=BORDER)
    draw.rounded_rectangle((21, 24, 33, 28), 2, fill=accent)
    draw.text((45, 26), label, font=font(15, True), fill=TEXT, anchor="lm")
    draw.line((20, 48, 580, 48), fill=BORDER)
    return image, draw


def vexim(frame):
    accent = "#c5adff"
    image, d = canvas("VEXIM  /  COMPILER", accent)
    phase = min(frame // 12, 2)
    panels = [
        (20, 266, "adder.vxm", ("input a u8", "output sum u9", "comb sum add …")),
        (334, 580, "adder.sv", ("input logic [7:0] a,", "output logic [8:0] sum", "assign sum = …;")),
    ]
    for index, (left, right, title, lines) in enumerate(panels):
        active = (phase == 0 and index == 0) or (phase == 2 and index == 1)
        d.rounded_rectangle((left, 64, right, 175), 10, fill=BACKGROUND, outline=accent if active else BORDER)
        d.text((left + 13, 76), title, font=font(14, True), fill=accent)
        for row, line in enumerate(lines):
            d.text((left + 13, 105 + row * 19), line, font=font(14), fill=TEXT if active else MUTED)
    d.line((277, 119, 319, 119), fill=BORDER, width=2)
    d.line((312, 112, 319, 119, 312, 126), fill=BORDER, width=2)
    x = 278 + min(frame / 30, 1) * 39
    d.ellipse((x - 3, 116, x + 3, 122), fill=accent)
    d.text((300, 193), ("Vexim", "Rust", "SystemVerilog")[phase], font=font(14, True), fill=accent, anchor="mm")
    return image


def rtl_forge(frame):
    accent = "#6ee7dd"
    image, d = canvas("RTL FORGE  /  SIMULATION", accent)
    left, cell, top = 119, 55, 65
    d.rounded_rectangle((20, top, 580, 174), 10, fill=BACKGROUND, outline=BORDER)
    for step in range(9):
        x = left + step * cell
        d.line((x, 72, x, 164), fill=BORDER)
    for label, bits, y in (
        ("clk", (0, 1, 0, 1, 0, 1, 0, 1), 86),
        ("valid", (0, 0, 0, 1, 1, 0, 0, 0), 117),
        ("ready", (0, 0, 1, 1, 1, 1, 0, 0), 148),
    ):
        d.text((36, y), label, font=font(14, True), fill=MUTED, anchor="lm")
        points = [(left, y + 6 - 12 * bits[0])]
        for step, bit in enumerate(bits):
            level = y + 6 - 12 * bit
            points.extend(((left + step * cell, level), (left + (step + 1) * cell, level)))
        d.line(points, fill=accent, width=2)
    x = left + frame * 8 * cell / (FRAMES - 1)
    d.line((x, 73, x, 165), fill="#edfdfa", width=2)
    d.text((20, 193), "Icarus Verilog  /  Yosys  /  SymbiYosys", font=font(13), fill=MUTED, anchor="lm")
    return image


def fiscal(frame):
    accent = "#f5c978"
    image, d = canvas("SISTEMA FISCAL  /  NF-e", accent)
    phase = min(frame // 14, 2)
    d.line((104, 115, 496, 115), fill=BORDER, width=2)
    x = 104 + min(frame / 37, 1) * 392
    d.ellipse((x - 5, 110, x + 5, 120), fill=accent)
    for index, (center, label, symbol) in enumerate(((104, "FastAPI", "{}"), (300, "NF-e XML", "<>"), (496, "DANFE PDF", "PDF"))):
        active = index == phase
        color = accent if active else MUTED
        d.rounded_rectangle((center - 41, 73, center + 41, 151), 12, fill=BACKGROUND, outline=color)
        d.line((center - 21, 91, center + 8, 91, center + 21, 104, center + 21, 134, center - 21, 134, center - 21, 91), fill=color, width=2)
        d.text((center, 117), symbol, font=font(13, True), fill=color, anchor="mm")
        d.text((center, 179), label, font=font(16, True), fill=TEXT if active else MUTED, anchor="mm")
    return image


if __name__ == "__main__":
    for name, render in (("vexim", vexim), ("rtl-forge", rtl_forge), ("sistema-fiscal", fiscal)):
        frames = [render(index) for index in range(FRAMES)]
        frames[0].save(
            ASSETS / f"{name}-flow.gif", save_all=True, append_images=frames[1:],
            duration=85, loop=0, optimize=True, disposal=1,
        )
