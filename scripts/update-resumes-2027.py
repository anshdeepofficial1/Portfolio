#!/usr/bin/env python3
"""Correct graduation-year text in both original PDF resumes and regenerate PNG previews."""
from pathlib import Path
import fitz

DIR = Path("public/resumes")
for kind in ("coding", "editing"):
    path = DIR / f"resume_{kind}.pdf"
    doc = fitz.open(path)
    matches = []
    for page in doc:
        for area in page.search_for("2028"):
            candidates = []
            for block in page.get_text("dict")["blocks"]:
                if "lines" not in block:
                    continue
                for line in block["lines"]:
                    for span in line["spans"]:
                        if fitz.Rect(span["bbox"]).intersects(area):
                            candidates.append(span)
            if not candidates:
                raise RuntimeError(f"{path}: cannot identify original font for 2028")
            span = min(candidates, key=lambda s: abs(s["bbox"][1] - area.y0))
            matches.append((page, area, span["size"], span["color"], span["font"], span["origin"][1]))
    if not matches:
        raise RuntimeError(f"{path}: could not locate editable text 2028; no files changed")
    for page, area, size, color, font, baseline in matches:
        # Search rectangle gives the exact old glyph bounds; safely remove old text.
        page.add_redact_annot(area, fill=(1, 1, 1))
    for page in doc:
        page.apply_redactions(images=0, graphics=0, text=0)
    for page, area, size, color, font, baseline in matches:
        # Reuse original text color and size; use a PDF standard font matching original family.
        low = font.lower()
        base = ("cour" if "cour" in low else "times" if ("times" in low or "serif" in low) else "helv")
        if "bold" in low:
            base = {"helv": "hebo", "times": "tibo", "cour": "cobo"}[base]
        if "italic" in low or "oblique" in low:
            base = {"helv": "heit", "hebo": "hebi", "times": "tiit", "tibo": "tibi", "cour": "coit", "cobo": "cobi"}.get(base, base)
        rgb = ((color >> 16 & 255) / 255, (color >> 8 & 255) / 255, (color & 255) / 255)
        page.insert_text((area.x0, baseline), "2027", fontsize=size, fontname=base, color=rgb, overlay=True)
    output = path.with_suffix(".corrected.pdf")
    doc.save(output, garbage=4, deflate=True)
    doc.close()
    output.replace(path)
    check = fitz.open(path)
    assert not any(p.search_for("2028") for p in check), f"2028 still in {path}"
    assert any(p.search_for("2027") for p in check), f"2027 missing in {path}"
    # Previews are derived from the corrected PDF, not edited independently.
    first = check[0]
    image = first.get_pixmap(matrix=fitz.Matrix(2, 2), alpha=False)
    image.save(DIR / f"resume_{kind}.png")
    print(f"Updated {path}, {len(matches)} occurrence(s); regenerated PNG preview")
    check.close()
