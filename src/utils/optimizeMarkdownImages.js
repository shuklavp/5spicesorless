// Upgrades the <img> tags in rendered markdown (e.g. ![](/illustrations/foo.png))
// to use the optimized WebP copies listed in src/data/image-manifest.json:
// adds srcset, sizes, width/height (prevents layout shift) and lazy-loading.
// When a sibling *-dark.png exists in the manifest, emits a borderless dark-mode
// silver-slate engraving paired with the light-mode blue-ink sketch.
import manifest from '../data/image-manifest.json';

// Essay plates sit in a max-w-3xl column (672px), full width on phones.
const SIZES = '(min-width: 768px) 672px, 100vw';

function buildTag(tag, src, entry, loading, extraClass) {
  const srcset = entry.variants.map((v) => `${v.src} ${v.w}w`).join(', ');
  let out = tag.replace(/\ssrc="[^"]+"/i, ` src="${src}"`);
  if (/\sclass="/i.test(out)) {
    out = out.replace(/\sclass="([^"]*)"/i, (_, c) => ` class="${c} ${extraClass}"`);
  } else {
    out = out.replace(/\s*\/?>$/, ` class="${extraClass}"${out.endsWith('/>') ? ' />' : '>'}`);
  }
  const attrs = ` srcset="${srcset}" sizes="${SIZES}" width="${entry.width}" height="${entry.height}" decoding="async" loading="${loading}"`;
  return out.replace(/\s*\/?>$/, `${attrs}${out.endsWith('/>') ? ' />' : '>'}`);
}

export function optimizeMarkdownImages(html) {
  let first = true;
  return html.replace(/<img\b[^>]*>/gi, (tag) => {
    const src = /\ssrc="([^"]+)"/i.exec(tag)?.[1];
    const entry = src && manifest[src];
    if (!entry) return tag;
    const loading = first ? 'eager' : 'lazy';
    first = false;
    const darkSrc = src.endsWith('.png') && !src.endsWith('-dark.png')
      ? src.replace(/\.png$/, '-dark.png')
      : null;
    let darkEntry = darkSrc && manifest[darkSrc];
    let darkFile = darkSrc;
    // No hand-made dark file: fall back to the automatic dark-mode WebP, if one exists.
    if (!darkEntry && darkSrc) {
      const autoSrc = darkSrc.replace(/-dark\.png$/, '-dark-auto.webp');
      if (manifest[autoSrc]) {
        darkEntry = manifest[autoSrc];
        darkFile = autoSrc;
      }
    }
    if (darkEntry) {
      const lightTag = buildTag(tag, src, entry, loading, 'dark:hidden');
      const darkTag = buildTag(tag, darkFile, darkEntry, loading, 'hidden dark:block');
      return lightTag + darkTag;
    }
    const srcset = entry.variants.map((v) => `${v.src} ${v.w}w`).join(', ');
    const attrs = ` srcset="${srcset}" sizes="${SIZES}" width="${entry.width}" height="${entry.height}" decoding="async" loading="${loading}"`;
    return tag.replace(/\s*\/?>$/, `${attrs}${tag.endsWith('/>') ? ' />' : '>'}`);
  });
}
