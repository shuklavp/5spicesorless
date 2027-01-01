// functions/api/checklist-download.js
// Counts downloads of the Founder Starter Checklist.
//
// Each counted download adds one to three daily counters in the CHECKLIST_STATS
// KV namespace (days are UTC):
//   downloads:YYYY-MM-DD              total downloads (original key, unchanged)
//   country:YYYY-MM-DD:MY             downloads by country code ('XX' if unknown)
//   ref:YYYY-MM-DD:linkedin.com       downloads by landing referrer hostname
// Referrers with no source are 'direct'; referrers from this site are 'internal'.
// Only aggregate counters are stored: no IP addresses, user agents or full URLs.
// Owner devices send a 5s_owner=1 cookie and are not counted.
// If the KV binding is not configured, the function simply answers and the
// download itself is unaffected.

const reply = () => new Response(null, { status: 204, headers: { 'Cache-Control': 'no-store' } });

function isOwner(request) {
  const cookies = request.headers.get('Cookie') || '';
  return cookies.split(';').some((part) => part.trim() === '5s_owner=1');
}

function normaliseHost(host) {
  return host.toLowerCase().replace(/\.$/, '').replace(/^www\./, '');
}

function matchesDomain(host, domain) {
  return host === domain || host.endsWith('.' + domain);
}

export function referrerBucket(value, request) {
  if (typeof value !== 'string') return 'direct';
  const input = value.trim();
  if (!input || input === 'direct') return 'direct';
  if (input === 'internal') return 'internal';
  if (input === 'other') return 'other';
  try {
    const parsed = new URL(input.includes('://') ? input : 'https://' + input);
    if (!['http:', 'https:', 'android-app:'].includes(parsed.protocol)) return 'direct';
    const host = normaliseHost(parsed.hostname);
    if (!host) return 'direct';
    let current = '';
    try { current = normaliseHost(new URL(request.url).hostname); } catch (err) {}
    if (host === current || matchesDomain(host, '5spicesorless.com') || matchesDomain(host, '5spicesorless.pages.dev')) {
      return 'internal';
    }
    // Never store an IP address, even when it appears as a referrer.
    if (/^[0-9.]+$/.test(host) || host.includes(':') || host.includes('[')) return 'other';
    if (host.length > 253 || !host.split('.').every((label) => /^[a-z0-9](?:[a-z0-9-]{0,61}[a-z0-9])?$/.test(label))) {
      return 'other';
    }
    return host;
  } catch (err) {
    return 'direct';
  }
}

async function increment(kv, key) {
  const current = Number((await kv.get(key)) || '0');
  // KV is eventually consistent, so a burst of downloads in the same second
  // can undercount slightly. Fine for a simple download tally.
  await kv.put(key, String(current + 1));
}

export async function onRequestPost({ request, env }) {
  const kv = env.CHECKLIST_STATS;
  if (!kv) return reply();
  try {
    if (isOwner(request)) return reply();

    // Current clients send only the landing hostname as JSON. Older cached
    // pages send the plain text 'download'; use their request Referer instead.
    let payload = null;
    try {
      const text = await request.text();
      if (text.length <= 2048 && text.startsWith('{')) payload = JSON.parse(text);
    } catch (err) {}
    if (payload && payload.owner === true) return reply();

    const source = payload && typeof payload.ref === 'string'
      ? payload.ref
      : (request.headers.get('Referer') || '');
    const day = new Date().toISOString().slice(0, 10);
    const rawCountry = typeof request.cf?.country === 'string' ? request.cf.country.toUpperCase() : '';
    const country = /^[A-Z0-9]{2}$/.test(rawCountry) ? rawCountry : 'XX';
    const referrer = referrerBucket(source, request);

    // A failed breakdown write must not prevent the total, or the other breakdown.
    await Promise.allSettled([
      increment(kv, 'downloads:' + day),
      increment(kv, 'country:' + day + ':' + country),
      increment(kv, 'ref:' + day + ':' + referrer),
    ]);
  } catch (err) {
    // Never fail the beacon.
  }
  return reply();
}

export async function onRequestGet() {
  return reply();
}
