"""Render PPTX slides to 16:9 PNG previews via Pillow and verify notes/shapes."""
import io
import os
from PIL import Image, ImageDraw, ImageFont
from pptx import Presentation
from pptx.enum.shapes import MSO_SHAPE

OUT_ROOT = os.path.abspath(os.path.join(os.path.dirname(__file__), ".."))
SCALE = 96  # 13.333 * 96 = 1280 px, 7.5 * 96 = 720 px


def emu_to_px(emu):
    return int(round(emu / 914400.0 * SCALE))


def get_font(pt, bold=False):
    sz = max(8, int(round(pt * 1.15)))
    candidates = [
        r"C:\Windows\Fonts\arialbd.ttf" if bold else r"C:\Windows\Fonts\arial.ttf",
        r"C:\Windows\Fonts\segoeui.ttf",
    ]
    for c in candidates:
        if os.path.exists(c):
            return ImageFont.truetype(c, sz)
    return ImageFont.load_default()


def rgb_from_fill(fill):
    try:
        if fill.type == 1 and fill.fore_color and fill.fore_color.rgb:
            r = fill.fore_color.rgb
            return (r[0], r[1], r[2])
    except Exception:
        pass
    return None


def wrap_text(draw, text, font, max_w):
    lines = []
    for para in text.split("\n"):
        if not para.strip():
            continue
        words = para.split(" ")
        cur = ""
        for w in words:
            test = (cur + " " + w).strip()
            bbox = draw.textbbox((0, 0), test, font=font)
            if bbox[2] - bbox[0] <= max_w or not cur:
                cur = test
            else:
                lines.append(cur)
                cur = w
        if cur:
            lines.append(cur)
    return lines


def render_deck(pptx_path, out_dir):
    os.makedirs(out_dir, exist_ok=True)
    prs = Presentation(pptx_path)
    W = emu_to_px(prs.slide_width)
    H = emu_to_px(prs.slide_height)
    missing_notes = []
    empty_slides = []

    for idx, slide in enumerate(prs.slides, 1):
        notes = slide.notes_slide.notes_text_frame.text.strip()
        if not notes:
            missing_notes.append(idx)
        if len(slide.shapes) == 0:
            empty_slides.append(idx)

        bg_col = rgb_from_fill(slide.background.fill) or (247, 249, 252)
        img = Image.new("RGB", (W, H), bg_col)
        draw = ImageDraw.Draw(img)

        for sh in slide.shapes:
            x = emu_to_px(sh.left)
            y = emu_to_px(sh.top)
            w = max(1, emu_to_px(sh.width))
            h = max(1, emu_to_px(sh.height))

            if sh.shape_type == 13:  # Picture
                try:
                    pic = Image.open(io.BytesIO(sh.image.blob)).convert("RGBA")
                    pic = pic.resize((w, h), Image.Resampling.LANCZOS)
                    img.paste(pic, (x, y), pic)
                except Exception:
                    draw.rectangle([x, y, x + w, y + h], outline=(200, 0, 0), width=2)
                continue

            fcol = rgb_from_fill(sh.fill)
            lcol = None
            try:
                if sh.line.fill.type == 1 and sh.line.color and sh.line.color.rgb:
                    lr = sh.line.color.rgb
                    lcol = (lr[0], lr[1], lr[2])
            except Exception:
                pass

            if fcol is not None or lcol is not None:
                is_diamond = False
                try:
                    is_diamond = (sh.auto_shape_type == MSO_SHAPE.DIAMOND)
                except Exception:
                    pass
                if is_diamond:
                    pts = [(x + w // 2, y), (x + w, y + h // 2), (x + w // 2, y + h), (x, y + h // 2)]
                    draw.polygon(pts, fill=fcol, outline=lcol)
                else:
                    draw.rectangle([x, y, x + w, y + h], fill=fcol, outline=lcol, width=2 if lcol else 0)

            if sh.has_text_frame:
                is_diamond = False
                try:
                    is_diamond = (sh.auto_shape_type == MSO_SHAPE.DIAMOND)
                except Exception:
                    pass
                cy = y + (h // 3 if is_diamond else 6)
                for p in sh.text_frame.paragraphs:
                    txt = p.text.replace("\r", "").replace("\n", " ").strip()
                    if not txt:
                        continue
                    pt = p.font.size.pt if p.font.size else 12
                    bold = bool(p.font.bold)
                    tcol = (20, 32, 51)
                    try:
                        if p.font.color and p.font.color.rgb:
                            tr = p.font.color.rgb
                            tcol = (tr[0], tr[1], tr[2])
                    except Exception:
                        pass
                    font = get_font(pt, bold=bold)
                    for ln in wrap_text(draw, txt, font, max(20, w - 14)):
                        if is_diamond:
                            bbox = draw.textbbox((0, 0), ln, font=font)
                            tw = bbox[2] - bbox[0]
                            draw.text((x + max(4, (w - tw) // 2), cy), ln, fill=tcol, font=font)
                        else:
                            draw.text((x + 8, cy), ln, fill=tcol, font=font)
                        cy += int(pt * 1.35) + 2

        out_png = os.path.join(out_dir, f"slide_{idx:02d}.png")
        img.save(out_png)

    print(f"Rendered {len(prs.slides)} slides for {os.path.basename(pptx_path)} -> {out_dir}")
    print(f"  missing_notes={missing_notes} empty_slides={empty_slides}")


if __name__ == "__main__":
    render_deck(
        os.path.join(OUT_ROOT, "AGV_Mathematical_Modelling_and_Optimization.pptx"),
        os.path.join(OUT_ROOT, "previews", "mathematical_model"),
    )
    render_deck(
        os.path.join(OUT_ROOT, "AGV_Software_Logic_Unique_Solution_and_Low_Cost_Deployment.pptx"),
        os.path.join(OUT_ROOT, "previews", "software_logic"),
    )
