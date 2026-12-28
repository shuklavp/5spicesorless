// Prebuild step: automatic dark-mode versions of blue line sketches.
//
// Runs before scripts/optimize-images.mjs (see "prebuild" in package.json).
// For each blue line sketch on the allowlist below, it makes sure a
// <name>-dark-auto.webp exists next to the source. The converter
// (scripts/convert_dark_sketch.py) turns the white paper transparent and
// redraws the blue ink in silver-blue (#C2D3EA, max alpha 0.85).
//
// Rules:
// - Only files on ALLOWLIST are ever converted. Photos, logos, footer art and
//   the legacy light-on-dark *-sketch.jpeg files are never touched.
// - profile-sketch* (the About portrait) is never converted.
// - If a hand-made <name>-dark.png exists beside the source, it wins and no
//   auto version is used (the Home house and the British Library keep theirs).
// - The generated *-dark-auto.webp files are committed, so the Cloudflare Pages
//   build works even when Python, Pillow or numpy are missing. This step never
//   fails the build: problems are reported as warnings and it exits 0.
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { spawnSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const publicDir = path.join(root, 'public');
const converter = path.join(root, 'scripts', 'convert_dark_sketch.py');

// Blue line sketches on light or transparent paper, relative to public/.
export const ALLOWLIST = [
  'food-sketch-blue.png',
  'life-sketch-blue.png',
  'work-sketch-blue.png',
  'sketches/postbox-sketch.png',
  'sketches/house-sketch.png',
  'streetscape-sketch.png',
  'illustrations/advisory-study.png',
  'illustrations/art-of-the-blank-page.png',
  'illustrations/bean-bags-on-the-floor.png',
  'illustrations/british-library-lucknow.png',
  'illustrations/chai-setup.png',
  'illustrations/due-diligence-checklist.png',
  'illustrations/empty-slate-purchase-order.png',
  'illustrations/fiction-scooter-bridge.png',
  'illustrations/opportunity-whiteboard-sketch.png',
  'illustrations/quiet-goal-notebook.png',
  'illustrations/same-dough-banh-mi-burger.png',
  'illustrations/same-dough-two-kitchens.png',
  'illustrations/village-courtyard.png',
];

const INK = '#C2D3EA';
const MAX_ALPHA = '0.85';

const warn = (msg) => console.warn('[dark-sketches] ' + msg);
const log = (msg) => console.log('[dark-sketches] ' + msg);

function handmadeDark(rel) {
  return rel.replace(/\.png$/i, '-dark.png');
}
function autoWebp(rel) {
  return rel.replace(/\.png$/i, '-dark-auto.webp');
}

const todo = [];
for (const rel of ALLOWLIST) {
  const src = path.join(publicDir, rel);
  const name = path.basename(rel).toLowerCase();
  if (name.startsWith('profile-sketch')) { log('skip portrait ' + rel); continue; }
  if (/\.jpe?g$/i.test(rel)) { log('skip legacy jpeg ' + rel); continue; }
  if (!fs.existsSync(src)) { warn('missing source ' + rel); continue; }
  if (fs.existsSync(path.join(publicDir, handmadeDark(rel)))) {
    log('keep hand-made dark version for ' + rel);
    continue;
  }
  const out = path.join(publicDir, autoWebp(rel));
  if (fs.existsSync(out) && fs.statSync(out).mtimeMs >= fs.statSync(src).mtimeMs) {
    log('up to date ' + autoWebp(rel));
    continue;
  }
  todo.push(rel);
}

if (todo.length === 0) {
  log('nothing to convert');
  process.exit(0);
}

const python = ['python3', 'python'].find((bin) => {
  const r = spawnSync(bin, ['-c', 'import PIL, numpy'], { stdio: 'ignore' });
  return r.status === 0;
});

if (!python) {
  for (const rel of todo) {
    const out = autoWebp(rel);
    if (fs.existsSync(path.join(publicDir, out))) warn('Python with Pillow and numpy not found; keeping committed ' + out);
    else warn('Python with Pillow and numpy not found and no committed ' + out + '; dark mode falls back to the existing image');
  }
  process.exit(0);
}

const tmp = fs.mkdtempSync(path.join(os.tmpdir(), 'dark-sketches-'));
try {
  for (const rel of todo) {
    const src = path.join(publicDir, rel);
    const r = spawnSync(python, [converter, src, tmp, '--ink', INK, '--max-alpha', MAX_ALPHA, '--skip', 'profile-sketch*', '*-sketch.jpeg'], { encoding: 'utf8' });
    const stem = path.basename(rel).replace(/\.png$/i, '');
    const made = path.join(tmp, stem + '-dark-auto.webp');
    if (r.status !== 0 || !fs.existsSync(made)) {
      const out = path.join(publicDir, autoWebp(rel));
      warn('conversion failed for ' + rel + ': ' + ((r.stderr || r.stdout || '').trim() || 'no output'));
      if (fs.existsSync(out)) warn('keeping existing ' + autoWebp(rel));
      continue;
    }
    fs.copyFileSync(made, path.join(publicDir, autoWebp(rel)));
    log('wrote ' + autoWebp(rel));
  }
} catch (e) {
  warn('unexpected error, continuing build: ' + (e && e.message));
} finally {
  fs.rmSync(tmp, { recursive: true, force: true });
}
process.exit(0);
