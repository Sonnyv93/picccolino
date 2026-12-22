"""
Second pass over the finished cutouts: takes the blue/lavender cast off the
white plates so they sit in the gold theme, and melts any side where the plate
was cut off by the camera frame, so no straight edges show.

Originals in public/photos/cutouts/ are never modified.
Usage: python3 scripts/plate_warm.py   (writes public/photos/plates/)
"""
import os
import numpy as np
from PIL import Image

SRC, DST, MAX = "public/photos/cutouts", "public/photos/plates", 1600
# name: how far to fade in from each cut side (left, right, top, bottom), 0-1
CUTS = {
    "burrata-della-nonna": (0.14, 0.14, 0, 0.20),
    "steak-shrimp-scampi": (0, 0, 0, 0.13),
    "caprese": (0, 0, 0, 0),
    "carbonara": (0.16, 0.16, 0, 0),
    "marechiara": (0, 0.10, 0, 0),
    "tripe-marinara": (0, 0, 0, 0),
    "eggplant-della-nonna": (0, 0, 0, 0.10),
    "eggplant-parm": (0.10, 0.16, 0.16, 0.14),
}


def ramp(dist, width):
    if not width:
        return np.ones_like(dist)
    t = np.clip(dist / width, 0, 1)
    return t * t * (3 - 2 * t)


os.makedirs(DST, exist_ok=True)
for name, (l, r, t, b) in CUTS.items():
    im = Image.open(f"{SRC}/{name}.webp").convert("RGBA")
    im = im.crop(im.getchannel("A").point(lambda v: 255 if v > 8 else 0).getbbox())
    im.thumbnail((MAX, MAX), Image.LANCZOS)
    a = np.asarray(im).astype(np.float32)
    rgb, alpha = a[..., :3] / 255, a[..., 3] / 255

    # Warm only near-neutral pixels (the plate); leave the food's colour alone.
    hi, lo = rgb.max(-1), rgb.min(-1)
    sat = (hi - lo) / np.maximum(hi, 1e-3)
    bluish = rgb[..., 2] >= hi - 1e-3
    neutral = np.clip(1.25 - sat / np.where(bluish, 0.50, 0.26), 0, 1)[..., None]
    lum = (rgb * np.array([0.2126, 0.7152, 0.0722], np.float32)).sum(-1, keepdims=True)
    plate = lum * np.array([1.03, 0.985, 0.90], np.float32)
    rgb = rgb * (1 - neutral) + plate * neutral
    rgb = np.clip(rgb * np.array([1.02, 1.0, 0.97], np.float32), 0, 1)

    h, w = alpha.shape
    y, x = np.mgrid[0:h, 0:w].astype(np.float32)
    x, y = x / (w - 1), y / (h - 1)
    alpha = alpha * ramp(x, l) * ramp(1 - x, r) * ramp(y, t) * ramp(1 - y, b)
    if name == "eggplant-parm":  # the cut runs diagonally across the top corner
        d = np.sqrt(((x - 0.47) / 0.60) ** 2 + ((y - 0.48) / 0.60) ** 2)
        alpha = alpha * ramp(1 - d, 0.26)

    out = np.dstack([rgb, alpha]) * 255
    path = f"{DST}/{name}.webp"
    Image.fromarray(out.round().astype(np.uint8)).save(path, "WEBP", quality=88, method=4)
    print(name, im.size, os.path.getsize(path) // 1024, "KB")
