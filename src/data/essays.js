// src/data/essays.js
import fm from 'front-matter';

// 1. Read all markdown files eagerly as raw text
const mdModules = import.meta.glob('../content/stories/*.md', {
  eager: true,
  query: '?raw',
  import: 'default'
});

const mdEssays = Object.entries(mdModules).map(([filepath, raw]) => {
  const parsed = fm(raw);
  const attributes = parsed.attributes || {};
  const slug = attributes.slug || filepath.split('/').pop().replace(/\.md$/, '');

  return {
    id: attributes.id || slug,
    slug: slug,
    title: attributes.title || 'Untitled',
    subtitle: attributes.subtitle || '',
    description: attributes.description || '',
    summary: attributes.summary || attributes.leadQuote || '',
    leadQuote: attributes.leadQuote || '',
    pullQuote: attributes.pullQuote || attributes.leadQuote || '',
    desk: (attributes.desk || 'work').toLowerCase(),
    deskLabel: attributes.deskLabel || attributes.desk || 'Work',
    category: attributes.category || 'General',
    subCategory: attributes.subCategory || attributes.category || 'General',
    categoryBadge: attributes.categoryBadge || attributes.subCategory || 'Operating & Perspective',
    date: attributes.date || 'October 2026',
    // Full ISO date (YYYY-MM-DD) used for structured data, RSS and the sitemap.
    // `date` above stays the human-readable "Month YYYY" shown on the site.
    datePublished: attributes.datePublished ? String(attributes.datePublished).slice(0, 10) : '',
    readTime: attributes.readTime || '5 min read',
    tags: attributes.tags || [],
    author: attributes.author || 'Vivek Shukla',
    heroImage: attributes.heroImage || null,
    illustration: attributes.illustration || null,
    illustrationDark: attributes.illustrationDark || null,
    markdownBody: parsed.body || '',
  };
});

// Newest first, by publication date, so the most recent story leads every
// listing (Home, Stories, and each Desk). The sort key is the ISO
// `datePublished` (YYYY-MM-DD); if that is missing, the display `date`
// ("Month YYYY" or an ISO date) is used instead. Stories with no usable date
// go last. Ties are broken by slug so the order is always the same.
// Array.prototype.sort is stable. RSS has its own newest-first sort.
const MONTHS = {
  january: 1, february: 2, march: 3, april: 4, may: 5, june: 6,
  july: 7, august: 8, september: 9, october: 10, november: 11, december: 12,
  jan: 1, feb: 2, mar: 3, apr: 4, jun: 6, jul: 7, aug: 8, sep: 9, sept: 9, oct: 10, nov: 11, dec: 12,
};

const toSortKey = (value) => {
  const text = String(value || '').trim();
  if (!text) return '';
  const iso = text.match(/^(\d{4})-(\d{2})(?:-(\d{2}))?/);
  if (iso) return `${iso[1]}-${iso[2]}-${iso[3] || '01'}`;
  const monthYear = text.match(/^([A-Za-z]+)\.?\s+(\d{4})$/);
  if (monthYear && MONTHS[monthYear[1].toLowerCase()]) {
    return `${monthYear[2]}-${String(MONTHS[monthYear[1].toLowerCase()]).padStart(2, '0')}-01`;
  }
  const parsed = new Date(text);
  if (!Number.isNaN(parsed.getTime())) return parsed.toISOString().slice(0, 10);
  return '';
};

export const storySortKey = (story) => toSortKey(story?.datePublished) || toSortKey(story?.date);

export const byNewestFirst = (a, b) => {
  const ka = storySortKey(a);
  const kb = storySortKey(b);
  if (ka && kb && ka !== kb) return ka < kb ? 1 : -1;
  if (ka && !kb) return -1;
  if (!ka && kb) return 1;
  return String(a.slug || '').localeCompare(String(b.slug || ''));
};

// The same stories in publication order (oldest first), for previous/next
// reading navigation on story pages, which follows reading order.
export const essaysOldestFirst = [...mdEssays].sort((a, b) => {
  const ka = storySortKey(a);
  const kb = storySortKey(b);
  if (ka && kb && ka !== kb) return ka < kb ? -1 : 1;
  if (ka && !kb) return -1;
  if (!ka && kb) return 1;
  return String(b.slug || '').localeCompare(String(a.slug || ''));
});

const sortedEssays = [...mdEssays].sort(byNewestFirst);

export const essays = sortedEssays;
export const ESSAYS_DATA = sortedEssays;

export const getStoryBySlug = (slug) => {
  return essays.find((story) => story.slug === slug);
};

export const getStoriesByDesk = (desk) => {
  return essays.filter((story) => story.desk?.toLowerCase() === desk?.toLowerCase());
};

export default essays;
