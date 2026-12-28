#!/usr/bin/env python3
"""Convert dark ink sketches on light paper into transparent dark-mode artwork.

Requires Pillow and numpy.
Example:
  python3 convert_dark_sketch.py sketch.png output/ --ink '#C2D3EA' --max-alpha 0.87
"""
from __future__ import annotations

import argparse
import fnmatch
import re
import sys
from pathlib import Path

import numpy as np
from PIL import Image, ImageOps

DEFAULT_INK = "#C2D3EA"
DEFAULT_MAX_ALPHA = 0.85
DEFAULT_THRESHOLD = 0.045
DEFAULT_GAMMA = 0.90
PORTRAIT_SKIP = ("profile-sketch*",)
EXTENSIONS = {".png", ".jpg", ".jpeg", ".webp"}


def colour(value: str) -> tuple[int, int, int]:
    v = value.strip().lstrip("#")
    if not re.fullmatch(r"[0-9a-fA-F]{6}", v):
        raise argparse.ArgumentTypeError("Use a six-digit hex colour such as #C2D3EA.")
    return tuple(int(v[i:i + 2], 16) for i in (0, 2, 4))


def unit(value: str) -> float:
    try:
        v = float(value)
    except ValueError:
        raise argparse.ArgumentTypeError("Expected a number.")
    if not np.isfinite(v):
        raise argparse.ArgumentTypeError("Expected a finite number.")
    return v


def skipped(path: Path, patterns: list[str]) -> bool:
    # Portraits are always excluded, even if additional skip patterns are supplied.
    for pattern in (*PORTRAIT_SKIP, *patterns):
        p = pattern.lower()
        if fnmatch.fnmatch(path.name.lower(), p) or fnmatch.fnmatch(path.stem.lower(), p):
            return True
        if fnmatch.fnmatch(path.as_posix().lower(), p):
            return True
    return False


def convert(path: Path, ink=(194, 211, 234), max_alpha=DEFAULT_MAX_ALPHA,
            threshold=DEFAULT_THRESHOLD, gamma=DEFAULT_GAMMA):
    with Image.open(path) as source:
        fmt = source.format
        im = ImageOps.exif_transpose(source).convert("RGBA")
    rgba = np.asarray(im, dtype=np.float32)
    rgb = rgba[..., :3]
    src_alpha = rgba[..., 3] / 255.0
    weights = np.array([0.2126, 0.7152, 0.0722], dtype=np.float32)
    raw_lum = rgb @ weights

    # Estimate paper only from substantial, fully visible areas. Transparent
    # sources often contain ink pixels alone and no paper pixels at all.
    mostly_transparent = float((src_alpha < 0.01).mean()) > 0.05
    solid = src_alpha >= 0.98
    if mostly_transparent:
        light_solid = solid & (raw_lum >= 200)
        if light_solid.mean() > 0.10:
            samples = raw_lum[light_solid]
        else:
            samples = None
    else:
        visible = src_alpha > 0.5
        samples = raw_lum[visible] if visible.any() else None

    if samples is None:
        paper = 255.0
    else:
        # The dominant bright band is a better estimate of off-white paper
        # than an extreme percentile pulled up by a few pure-white specks.
        hist, _ = np.histogram(samples, bins=256, range=(0, 256))
        smooth = np.convolve(np.pad(hist.astype(float), (3, 3), mode="edge"),
                             np.ones(7) / 7, mode="valid")
        # Find the strongest peak among pixels in the brighter half of the
        # distribution, allowing for drawings that extend to every edge.
        high = float(np.percentile(samples, 90))
        low_bound = max(0, int(high - 18))
        peak = low_bound + int(np.argmax(smooth[low_bound:]))
        band = samples[np.abs(samples - peak) <= 6]
        paper = float(np.median(band)) if band.size else high

    if paper < 170:
        raise ValueError(
            f"background luminance is {paper:.0f}; expected dark ink on light paper. "
            "Legacy dark or coloured background images are not supported."
        )

    # Flatten existing transparency onto the detected paper colour.
    lum = raw_lum * src_alpha + paper * (1.0 - src_alpha)

    # Estimate full ink from the darker part of the actual marks.
    marks = lum < paper - 30
    if marks.any():
        ink_level = float(np.percentile(lum[marks], 10))
    else:
        ink_level = 60.0
    ink_level = float(np.clip(ink_level, 35.0, paper - 80.0))
    span = paper - ink_level

    # Adapt modestly to paper grain and compression noise without treating
    # the drawing itself as noise.
    near_paper = (lum >= paper - 16) & (lum <= paper + 16) & (src_alpha >= 0.98)
    noise = 0.0
    if near_paper.any() and near_paper.mean() > 0.05:
        noise = float(np.median(np.abs(lum[near_paper] - paper)) * 1.4826)
    base = max(threshold, 0.055) if fmt == "JPEG" and threshold == DEFAULT_THRESHOLD else threshold
    adaptive = min(3.0 * noise / span, 0.085) if threshold > 0 else 0.0
    floor = max(base, adaptive)
    floor = min(floor, 0.95)

    darkness = np.clip((paper - lum) / span, 0.0, 1.0)
    t = np.clip((darkness - floor) / (1.0 - floor), 0.0, 1.0)
    # Smooth rise just above the cutoff avoids a harsh tonal step.
    curve = np.power(t, gamma)
    s = np.clip(t / 0.08, 0.0, 1.0)
    smoothstep = s * s * (3.0 - 2.0 * s)
    alpha = curve * smoothstep
    alpha *= src_alpha > 0
    alpha = np.clip(alpha, 0.0, 1.0) * max_alpha
    alpha_u8 = np.rint(alpha * 255).astype(np.uint8)

    # Fill transparent pixels with the same ink to avoid dark resampling fringes.
    out = np.empty((*lum.shape, 4), dtype=np.uint8)
    out[..., :3] = ink
    out[..., 3] = alpha_u8
    info = dict(paper=round(paper, 1), ink_level=round(ink_level, 1),
                threshold=round(floor, 4), noise=round(noise, 2),
                max_alpha=int(alpha_u8.max()),
                transparent=round(float((alpha_u8 == 0).mean()), 4))
    return Image.fromarray(out, "RGBA"), info


def main(argv=None) -> int:
    parser = argparse.ArgumentParser(
        description=__doc__,
        formatter_class=argparse.RawDescriptionHelpFormatter,
        usage="%(prog)s INPUT [INPUT ...] OUTPUT_FOLDER [options]")
    parser.add_argument("paths", nargs="+", help="Input files or folders, followed by the output folder (unless -o is used).")
    parser.add_argument("-o", "--output", help="Output folder, as an alternative to the final positional argument.")
    parser.add_argument("--ink", type=colour, default=DEFAULT_INK, help="Ink colour (default: #C2D3EA).")
    parser.add_argument("--max-alpha", type=unit, default=DEFAULT_MAX_ALPHA,
                        help=f"Maximum opacity from 0 to 1 (default: {DEFAULT_MAX_ALPHA}).")
    parser.add_argument("--skip", nargs="+", action="extend", default=[], metavar="PATTERN",
                        help="Additional filename or path glob patterns to skip. profile-sketch* is always skipped.")
    parser.add_argument("--threshold", type=unit, default=DEFAULT_THRESHOLD,
                        help=f"Fraction of tonal range treated as paper (default: {DEFAULT_THRESHOLD}; JPEG minimum 0.055 by default).")
    parser.add_argument("--gamma", type=unit, default=DEFAULT_GAMMA,
                        help=f"Alpha curve exponent; below 1 lifts faint strokes (default: {DEFAULT_GAMMA}).")
    parser.add_argument("--recursive", action="store_true", help="Include subfolders and preserve their structure.")
    args = parser.parse_args(argv)

    if isinstance(args.ink, str):
        args.ink = colour(args.ink)
    if not 0 < args.max_alpha <= 1:
        parser.error("--max-alpha must be greater than 0 and at most 1.")
    if not 0 <= args.threshold < 1:
        parser.error("--threshold must be at least 0 and less than 1.")
    if not 0.2 <= args.gamma <= 3:
        parser.error("--gamma must be between 0.2 and 3.")

    paths = list(args.paths)
    output = args.output
    if output is None:
        if len(paths) < 2:
            parser.error("Provide at least one input and an output folder.")
        output = paths.pop()
    outdir = Path(output).expanduser().resolve()

    jobs: list[tuple[Path, Path]] = []
    seen = set()
    errors = 0

    def add(p: Path, relative: Path):
        p = p.resolve()
        if p in seen:
            return
        seen.add(p)
        if skipped(p, args.skip):
            print(f"SKIP {p}: excluded")
            return
        if p.suffix.lower() not in EXTENSIONS:
            raise ValueError(f"Unsupported image type: {p}")
        jobs.append((p, relative))

    for item in paths:
        p = Path(item).expanduser().resolve()
        if not p.exists():
            print(f"ERROR {p}: input does not exist", file=sys.stderr)
            errors += 1
            continue
        if p.is_dir():
            entries = sorted(p.rglob("*") if args.recursive else p.iterdir())
            for f in entries:
                if not f.is_file() or f.suffix.lower() not in EXTENSIONS:
                    continue
                resolved = f.resolve()
                if outdir != p and outdir in resolved.parents:
                    continue
                stem = f.stem.lower()
                if not skipped(resolved, args.skip) and (
                    stem.endswith("-dark") or stem.endswith("_dark") or stem.endswith("-dark-auto")
                ):
                    print(f"SKIP {f}: existing dark asset")
                    continue
                add(f, f.relative_to(p).parent)
        else:
            try:
                add(p, Path("."))
            except ValueError as e:
                print(f"ERROR {e}", file=sys.stderr)
                errors += 1

    # Keep same-named PNG and JPEG inputs from overwriting each other.
    counts: dict[str, int] = {}
    for p, rel in jobs:
        key = str(rel / p.stem).lower()
        counts[key] = counts.get(key, 0) + 1

    inputs = {p for p, _ in jobs}
    written = set()
    for p, rel in jobs:
        key = str(rel / p.stem).lower()
        stem = p.stem
        if counts[key] > 1:
            stem += "-" + p.suffix.lower().lstrip(".")
        base = outdir / rel / f"{stem}-dark-auto"
        png, webp = Path(str(base) + ".png"), Path(str(base) + ".webp")
        try:
            targets = [png.resolve(), webp.resolve()]
            if any(t in inputs or t in written for t in targets):
                raise ValueError("output would overwrite an input or another output")
            im, info = convert(p, args.ink, args.max_alpha, args.threshold, args.gamma)
            png.parent.mkdir(parents=True, exist_ok=True)
            im.save(png, format="PNG", optimize=True)
            im.save(webp, format="WEBP", lossless=True, quality=100, method=4, exact=True)
            written.update(targets)
            print(f"OK {p} -> {png} and {webp.name} | {info}")
        except (OSError, ValueError) as e:
            print(f"ERROR {p}: {e}", file=sys.stderr)
            errors += 1
    return 1 if errors else 0


if __name__ == "__main__":
    sys.exit(main())
