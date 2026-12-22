"""
Regenerate the site's QR codes: Toast ordering, catering, private parties.

Only needed if one of the addresses changes:
    pip3 install qrcode
    python3 scripts/make-qr.py

Writes public/qr/*.svg — vector, so they stay sharp printed at any
size (counter card, table tent, takeout bag).
"""
import os

import qrcode

SITE = "https://www.piccolinoitaliankitchen.com"
CODES = {
    "order-toast": (
        "https://order.toasttab.com/online/"
        "piccolino-italian-kitchen-llc-1177-fischer-blvd-suite-2",
        "QR code linking to Piccolino online ordering on Toast",
    ),
    "catering": (f"{SITE}/catering", "QR code linking to the Piccolino catering menu"),
    "private-parties": (
        f"{SITE}/private-parties",
        "QR code linking to the Piccolino private party packages",
    ),
}

os.makedirs("public/qr", exist_ok=True)
for name, (url, label) in CODES.items():
    qr = qrcode.QRCode(
        error_correction=qrcode.constants.ERROR_CORRECT_M,  # ~15% damage tolerance
        box_size=1,
        border=2,
    )
    qr.add_data(url)
    qr.make(fit=True)
    matrix = qr.get_matrix()
    n = len(matrix)
    rects = "".join(
        f'<rect x="{x}" y="{y}" width="1" height="1" rx="0.18"/>'
        for y, row in enumerate(matrix)
        for x, dark in enumerate(row)
        if dark
    )
    out = f"public/qr/{name}.svg"
    with open(out, "w") as f:
        f.write(
            f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 {n} {n}" '
            f'shape-rendering="geometricPrecision" fill="currentColor" role="img" '
            f'aria-label="{label}">{rects}</svg>'
        )
    print(f"wrote {out} — {n}x{n} modules, version {qr.version}")
