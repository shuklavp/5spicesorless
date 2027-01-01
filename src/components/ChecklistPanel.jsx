// src/components/ChecklistPanel.jsx
// Free, open download of the Founder Starter Checklist, with an optional note
// afterwards. Nothing sits in front of the download.
import React, { useEffect, useRef, useState } from 'react';
import { Check, Download, Loader2 } from 'lucide-react';
import { FORM_ENDPOINTS } from '../config/forms';

const PDF_URL = '/downloads/founder-starter-checklist.pdf';
const PDF_NAME = 'Founder-Starter-Checklist-5-Spices-or-Less.pdf';

const STAGES = [
  'Concept or idea',
  'Building the product',
  'Early traction',
  'Revenue and growing',
  'Preparing to raise',
];

const SECTIONS = [
  ['01', 'Settle the ownership early'],
  ['02', 'Keep the books in order'],
  ['03', 'Write the job before you hire'],
  ['04', 'Make room for the board'],
  ['05', 'Keep one company folder'],
  ['06', 'Be ready before anyone asks'],
];

const inputClass =
  'w-full px-4 py-3 rounded-2xl bg-white dark:bg-canvas-dark border border-canvas-border dark:border-canvas-darkBorder text-base sm:text-sm text-ink-900 dark:text-white placeholder:text-ink-400 focus:outline-none focus:ring-2 focus:ring-berry-600 focus:border-berry-600';
const labelClass =
  'block text-xs font-mono uppercase tracking-wider text-ink-700 dark:text-ink-200 font-bold mb-2';

// Records one download without holding anything up. Uses a quiet beacon to the
// site's own /api/checklist-download function, and falls back to fetch.
function recordDownload() {
  try {
    const url = '/api/checklist-download';
    const tracking = window.__5sDownloadTracking;
    if (tracking && tracking.isOwner()) return;

    // The function rechecks these flags and reduces the referrer to a hostname.
    let ref = 'direct';
    if (tracking) ref = tracking.getReferrer();
    else if (document.referrer) {
      try { ref = new URL(document.referrer).hostname || 'direct'; } catch (err) {}
    }
    const body = JSON.stringify({ ref });
    if (navigator.sendBeacon && navigator.sendBeacon(url, new Blob([body], { type: 'text/plain' }))) return;
    fetch(url, { method: 'POST', body, keepalive: true, credentials: 'same-origin' }).catch(() => {});
  } catch (err) {
    // Analytics must never get in the way of the download.
  }
}

export default function ChecklistPanel() {
  const noteRef = useRef(null);
  const loadedAt = useRef(Date.now());
  const [downloaded, setDownloaded] = useState(false);
  const [status, setStatus] = useState('idle');
  const [error, setError] = useState('');
  const [trap, setTrap] = useState('');
  const [form, setForm] = useState({ name: '', email: '', company: '', sector: '', stage: '' });

  useEffect(() => {
    loadedAt.current = Date.now();
  }, []);

  const onDownload = () => {
    recordDownload();
    setDownloaded(true);
    window.setTimeout(() => {
      const el = noteRef.current;
      if (!el) return;
      const reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      el.scrollIntoView({ behavior: reduce ? 'auto' : 'smooth', block: 'center' });
    }, 600);
  };

  const update = (key) => (e) => setForm((f) => ({ ...f, [key]: e.target.value }));

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    if (!form.email.includes('@')) {
      setError('Please enter an email address so I can reply.');
      return;
    }
    // Quietly drop bots: a filled honeypot, or a form sent faster than a person could fill it.
    if (trap || Date.now() - loadedAt.current < 2500) {
      setStatus('done');
      return;
    }
    setStatus('sending');
    try {
      const res = await fetch(FORM_ENDPOINTS.advisory, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify({
          form_type: 'founder_starter_checklist',
          _subject: '[5 Spices Checklist] Note from a founder',
          from_name: '5 Spices or Less: Founder Starter Checklist',
          name: form.name,
          email: form.email,
          company: form.company,
          sector: form.sector,
          stage: form.stage,
          downloaded: downloaded ? 'yes' : 'not recorded',
        }),
      });
      setStatus(res.ok ? 'done' : 'error');
      if (!res.ok) setError('Something went wrong. Please try again, or write to vivek@5spicesorless.com.');
    } catch (err) {
      setStatus('error');
      setError('Something went wrong. Please try again, or write to vivek@5spicesorless.com.');
    }
  };

  return (
    <div className="space-y-14">
      <section aria-labelledby="download-heading" className="edge-lit-dm rounded-3xl border border-canvas-border dark:border-canvas-darkBorder bg-canvas-subtle dark:bg-canvas-darkCard px-6 py-8 sm:px-10 sm:py-10">
        <h2 id="download-heading" className="font-serif text-2xl sm:text-3xl font-bold text-ink-950 dark:text-white leading-snug mb-5">
          What the one page covers
        </h2>
        <ol className="grid grid-cols-1 sm:grid-cols-2 gap-x-8 gap-y-3 mb-8">
          {SECTIONS.map(([n, label]) => (
            <li key={n} className="flex items-baseline gap-3 font-serif text-lg text-ink-800 dark:text-stone-200">
              <span className="font-mono text-xs text-berry-700 dark:text-berry-400 tabular-nums">{n}</span>
              <span>{label}</span>
            </li>
          ))}
        </ol>
        <div className="flex flex-col sm:flex-row sm:items-center gap-4">
          <a
            href={PDF_URL}
            download={PDF_NAME}
            onClick={onDownload}
            className="inline-flex items-center justify-center gap-2 rounded-full bg-ink-900 hover:bg-ink-800 dark:bg-stone-100 dark:text-ink-950 dark:hover:bg-white text-white px-7 py-3.5 text-xs font-mono uppercase tracking-widest font-bold whitespace-nowrap transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-berry-600"
          >
            <Download className="w-4 h-4" aria-hidden="true" />
            Download the one-page checklist (PDF)
          </a>
          <p className="text-sm text-ink-600 dark:text-ink-300">
            Free, with no sign-up. Share it with any founder who might find it useful.
          </p>
        </div>
        {downloaded && (
          <p role="status" className="mt-4 text-sm text-ink-700 dark:text-ink-200">
            Your download should start straight away. If it does not,{' '}
            <a href={PDF_URL} className="underline decoration-berry-600/50 underline-offset-4 hover:text-berry-700 dark:hover:text-berry-400">
              open the PDF here
            </a>
            .
          </p>
        )}
      </section>

      <section
        ref={noteRef}
        id="note"
        aria-labelledby="note-heading"
        className={`scroll-mt-28 rounded-3xl border px-6 py-8 sm:px-10 sm:py-10 transition-colors duration-700 ${
          downloaded
            ? 'border-berry-300 dark:border-berry-800 bg-berry-50/60 dark:bg-canvas-darkCard'
            : 'border-canvas-border dark:border-canvas-darkBorder bg-white dark:bg-canvas-darkCard'
        }`}
      >
        <span className="font-mono text-xs uppercase tracking-widest text-berry-700 dark:text-berry-400 font-semibold block mb-3">
          Optional
        </span>
        <h2 id="note-heading" className="font-serif text-2xl sm:text-3xl font-bold text-ink-950 dark:text-white leading-snug mb-3">
          Tell me a little about what you are building
        </h2>
        <p className="font-serif text-lg text-ink-700 dark:text-stone-300 leading-relaxed mb-8 max-w-2xl">
          I hope the checklist is useful. If you would like to share a little about what you are building, or talk through the paid{' '}
          <a href="/advisory/" className="underline decoration-berry-600/50 underline-offset-4 hover:text-berry-700 dark:hover:text-berry-400">
            Founder Resource Kit
          </a>
          , leave a quick note below. There is no obligation.
        </p>

        {status === 'done' ? (
          <div role="status" className="flex items-start gap-3 text-ink-800 dark:text-ink-100">
            <Check className="w-5 h-5 mt-1 shrink-0 text-[#146B53] dark:text-[#6FD3B3]" aria-hidden="true" />
            <p className="font-serif text-lg">Thank you. Your note has reached me, and I will read it personally.</p>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-5">
            <div className="hidden" aria-hidden="true">
              <label htmlFor="checklist-website">Website</label>
              <input id="checklist-website" type="text" tabIndex={-1} autoComplete="off" value={trap} onChange={(e) => setTrap(e.target.value)} />
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
              <div>
                <label htmlFor="checklist-name" className={labelClass}>Name</label>
                <input id="checklist-name" name="name" type="text" autoComplete="name" value={form.name} onChange={update('name')} className={inputClass} />
              </div>
              <div>
                <label htmlFor="checklist-email" className={labelClass}>Email</label>
                <input id="checklist-email" name="email" type="email" required autoComplete="email" value={form.email} onChange={update('email')} className={inputClass} />
              </div>
              <div>
                <label htmlFor="checklist-company" className={labelClass}>Company name</label>
                <input id="checklist-company" name="company" type="text" autoComplete="organization" value={form.company} onChange={update('company')} className={inputClass} />
              </div>
              <div>
                <label htmlFor="checklist-sector" className={labelClass}>Sector</label>
                <input id="checklist-sector" name="sector" type="text" value={form.sector} onChange={update('sector')} className={inputClass} />
              </div>
              <div className="sm:col-span-2">
                <label htmlFor="checklist-stage" className={labelClass}>Stage in the startup journey</label>
                <select id="checklist-stage" name="stage" value={form.stage} onChange={update('stage')} className={inputClass}>
                  <option value="">Choose a stage</option>
                  {STAGES.map((s) => (
                    <option key={s} value={s}>{s}</option>
                  ))}
                </select>
              </div>
            </div>
            {error && (
              <p role="alert" className="text-sm text-berry-800 dark:text-berry-300">{error}</p>
            )}
            <button
              type="submit"
              disabled={status === 'sending'}
              className="inline-flex items-center justify-center gap-2 rounded-full border border-ink-900 dark:border-stone-100 text-ink-900 dark:text-white hover:bg-ink-900 hover:text-white dark:hover:bg-stone-100 dark:hover:text-ink-950 disabled:opacity-60 px-7 py-3 text-xs font-mono uppercase tracking-widest font-bold transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-berry-600"
            >
              {status === 'sending' ? (<><Loader2 className="w-4 h-4 animate-spin" aria-hidden="true" /><span>Sending</span></>) : 'Send note'}
            </button>
          </form>
        )}
      </section>
    </div>
  );
}
