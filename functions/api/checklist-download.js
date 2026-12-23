// functions/api/checklist-download.js
// Counts downloads of the Founder Starter Checklist.
//
// Each download adds one to a daily counter in the CHECKLIST_STATS KV namespace,
// keyed as downloads:YYYY-MM-DD (UTC). Nothing about the visitor is stored.
// If the KV binding is not configured, the function simply answers and the
// download itself is unaffected.

const reply = () => new Response(null, { status: 204, headers: { 'Cache-Control': 'no-store' } });

export async function onRequestPost({ env }) {
  const kv = env.CHECKLIST_STATS;
  if (kv) {
    try {
      const day = new Date().toISOString().slice(0, 10);
      const key = `downloads:${day}`;
      const current = Number((await kv.get(key)) || '0');
      // KV is eventually consistent, so a burst of downloads in the same second
      // can undercount slightly. Fine for a simple download tally.
      await kv.put(key, String(current + 1));
    } catch (err) {
      // Never fail the beacon.
    }
  }
  return reply();
}

export async function onRequestGet() {
  return reply();
}
