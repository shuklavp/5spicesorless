// src/components/AdvisoryPage.jsx
import React, { useState, useRef, useEffect } from 'react';
import { ArrowRight, Check, Compass, ShieldCheck, Sparkles, Send, Layers, Building2, HeartHandshake, AlertCircle } from 'lucide-react';
import Img from './Img.jsx';
import { FORM_ENDPOINTS } from '../config/forms';

const ADVISORY_PILLARS = [
  {
    id: 'operator',
    number: '01',
    badge: 'Hands-On Leadership',
    title: 'A Working Partner',
    focus: 'Day-to-day clarity and execution',
    path: '/advisory/fractional-operator',
    color: '#147166',
    bgPill: '#D8F3EC',
    summary: 'Between 15 and 60 people, teams often get bogged down in status meetings and endless slide decks. I step in directly for 3 to 6 months to cut away the clutter, put simple one-page decisions in place, and keep the team focused on steady progress.',
    icon: Layers,
  },
  {
    id: 'eir',
    number: '02',
    badge: 'Early Validation',
    title: 'Testing Ground',
    focus: 'Ground truth before capital',
    path: '/advisory/eir',
    color: '#0369A1',
    bgPill: '#E0F2FE',
    summary: 'The most expensive mistake in business is building before validating whether customers truly care. Having built an IoT venture from scratch with Macquarie backing, I help founders and investment studios test customer demand, margins, and unit economics before committing serious capital.',
    icon: Building2,
  },
  {
    id: 'confidant',
    number: '03',
    badge: 'Founder Counsel',
    title: 'A Ben to Your Jules',
    focus: 'Quiet perspective when things get loud',
    path: '/advisory/ben-to-jules',
    color: '#A3434A',
    bgPill: '#FCE4EC',
    summary: "A founder's seat is quiet and often lonely. When stakes are high, you need a calm, experienced friend in your corner: someone to help you separate daily noise from real structural hazards with quiet courtesy and unvarnished judgement.",
    icon: HeartHandshake,
  },
];

const PROOF_STATS = [
  { value: '40,000+', label: 'Installations, from a bootstrapped start' },
  { value: '1.8M', label: 'Meters in the pipeline, across 2,000 apartment complexes' },
  { value: '30+', label: 'Channel partners, carrying 60% of revenue' },
  { value: '85%+', label: 'Customer retention' },
  { value: '$4.5M+', label: 'Raised, from Macquarie and private investors writing small cheques' },
  { value: '160+', label: 'People, across four locations' },
];

const BOTTLENECKS = [
  {
    num: '01',
    title: 'The 15 to 60 Person Wall',
    description: 'Early informal communication stops working. Weekly syncs multiply, decisions drag, and founders spend 40 hours a week mediating internal alignment rather than building product.',
  },
  {
    num: '02',
    title: 'Co-founder & Executive Friction',
    description: 'Differences in pace, vision, or execution simmer quietly beneath the surface. We bring calm, neutral quiet courtesy to realign leadership without personal drama.',
  },
  {
    num: '03',
    title: 'The Boardroom Crossroads',
    description: 'Navigating investor expectations, preparing for institutional capital, or restructuring unit economics requires seasoned, unvarnished discipline rather than optimistic spin.',
  },
  {
    num: '04',
    title: 'The Fog of Noise',
    description: 'When sudden challenges hit: key customer churn, technical pivots, or cash stress, we provide the steady perspective to separate temporary hiccups from real structural threats.',
  },
];

export default function AdvisoryPage({ onNavigate, isDark }) {
  const [submitted, setSubmitted] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState('');
  const formLoadedAt = useRef(Date.now());
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    venture: '',
    stage: 'Post-Seed / Series A',
    advisoryMode: 'A Working Partner',
    timeline: 'Immediate (Next 2-4 weeks)',
    bottleneck: '',
    hp_company_url: '',
  });

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  const scrollToEnquiry = () => {
    const el = document.getElementById('enquiry');
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (formData.hp_company_url && formData.hp_company_url.trim() !== '') {
      setSubmitted(true);
      return;
    }

    if (Date.now() - formLoadedAt.current < 2500) {
      setSubmitted(true);
      return;
    }

    setIsSubmitting(true);
    setSubmitError('');

    const payload = {
      form_type: 'advisory',
      name: formData.name,
      email: formData.email,
      venture: formData.venture || '',
      stage: formData.stage,
      advisoryMode: formData.advisoryMode,
      timeline: formData.timeline,
      bottleneck: formData.bottleneck,
      _subject: 'New Advisory Enquiry: ' + formData.name + ' (' + formData.advisoryMode + ')',
    };

    try {
      const response = await fetch(FORM_ENDPOINTS.advisory, {
        method: 'POST',
        headers: {
          'Accept': 'application/json',
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(payload),
      });

      if (response.ok) {
        setSubmitted(true);
      } else {
        const data = await response.json().catch(() => null);
        const errMsg = data && data.errors
          ? data.errors.map((err) => err.message).join(', ')
          : 'Unable to submit enquiry. Please email directly at vivek@5spicesorless.com';
        setSubmitError(errMsg);
      }
    } catch (err) {
      setSubmitError('Connection error. Please reach out directly to vivek@5spicesorless.com');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#F1F2F4] dark:bg-[#080D18] text-[#0F172A] dark:text-[#F8FAFC] transition-colors duration-300">
      <div className="pt-36 sm:pt-44 pb-24 max-w-6xl mx-auto px-6 space-y-20">

        {/* SECTION 1: HERO & CONTEXT (With RHS Architectural Sketch) */}
        <section className="bg-white dark:bg-[#0F1829] rounded-3xl p-8 md:p-14 border border-[#E2E4E8] dark:border-[#1E293B] shadow-sm" id="collaboration-modes">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            {/* LHS: Operator Narrative & Positioning */}
            <div className="lg:col-span-7 space-y-6">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#FCE4EC] dark:bg-[#BC5259]/20 text-[#A3434A] dark:text-[#E8A0A5] text-xs font-mono tracking-widest uppercase">
                <Compass className="w-3.5 h-3.5" />
                Advisory & Operational Partnerships
              </div>

              <h1 className="font-serif text-3xl md:text-5xl font-bold tracking-tight text-ink-950 dark:text-white leading-tight">
                Direct counsel from someone who has lived the full founder cycle.
              </h1>

              <div className="space-y-4 text-base text-[#475569] dark:text-[#CBD5E1] leading-relaxed">
                <p>
                  Most advice arrives as polished decks and borrowed frameworks. Mine comes from thirty years inside operating businesses, from a bootstrapped start to an orderly exit. I work with a small number of founders to cut away what slows them down.
                </p>
                <p>
                  Progress comes from removing things, not adding them. There are three ways to work together, each kept deliberately lean.
                </p>
              </div>

              <div className="pt-2 flex flex-wrap gap-4">
                <a href="#collaboration-modes" className="inline-flex items-center justify-center gap-2 py-3.5 px-6 rounded-full text-white text-xs font-mono uppercase tracking-widest font-bold bg-[#146B53] hover:bg-[#0E523F] transition-all shadow-md">
                  Start a Quiet Conversation
                  <ArrowRight className="w-3.5 h-3.5" />
                </a>
              </div>
            </div>

            {/* RHS: Large Borderless Architectural Line Art (No Enclosing Box, No Captions) */}
            <div className="lg:col-span-5 flex items-center justify-center lg:justify-end relative z-10">
              <Img eager sizes="(min-width: 1024px) 840px, 640px"
                src="/illustrations/advisory-study.png"
                alt=""
                className="w-full max-w-lg lg:max-w-2xl h-auto object-contain mix-blend-multiply dark:hidden scale-110 lg:scale-125 transition-transform duration-500"
              />
              <Img sizes="(min-width: 1024px) 840px, 640px"
                src="/illustrations/advisory-study-dark.png"
                alt=""
                className="w-full max-w-lg lg:max-w-2xl h-auto object-contain hidden dark:block scale-110 lg:scale-125 transition-transform duration-500"
              />
            </div>
          </div>
        </section>

        {/* SECTION 1B: SMARTERHOMES PROOF BLOCK (trust signal, sits above the three modes) */}
        <section
          aria-labelledby="proof-heading"
          className="relative overflow-hidden rounded-3xl bg-[#F6F1E7] dark:bg-[#0F211B] text-ink-950 dark:text-[#ECF4F0] border border-[#DDD3BE] dark:border-[#1F3A31] shadow-sm p-6 sm:p-8 md:p-14"
        >
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-14 items-end">
            <div className="lg:col-span-7 space-y-5">
              <span className="text-xs font-mono uppercase tracking-widest text-[#146B53] dark:text-[#6FD3B3] font-semibold block">
                Who is behind this page
              </span>
              <h2 id="proof-heading" className="font-serif text-3xl md:text-5xl font-bold tracking-tight leading-tight">
                Zero to 40,000 installations. Then I handed it on.
              </h2>
            </div>
            <p className="lg:col-span-5 text-base text-ink-600 dark:text-[#B9CCC4] leading-relaxed">
              I founded SmarterHomes and pioneered smart water sub-metering in India. For five years, no one else was doing it. When competitors arrived, we stayed the largest. We also introduced metering as a service, the first model of its kind. Bootstrapped first, funded later. Thirty years of building, scaling and advising have taught me one thing: complexity is a choice, and simplicity is a discipline.
            </p>
          </div>

          <dl className="mt-10 md:mt-14 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-px rounded-2xl overflow-hidden bg-[#DDD3BE] dark:bg-[#1F3A31] border border-[#DDD3BE] dark:border-[#1F3A31]">
            {PROOF_STATS.map((stat) => (
              <div key={stat.label} className="flex flex-row-reverse items-center justify-end gap-4 sm:flex-col-reverse sm:items-stretch sm:gap-2 bg-[#F6F1E7] dark:bg-[#0F211B] p-5 md:p-7">
                <dt className="flex-1 sm:flex-none text-[11px] md:text-xs font-mono uppercase tracking-wider text-ink-600 dark:text-[#B9CCC4] leading-snug">
                  {stat.label}
                </dt>
                <dd className="w-32 shrink-0 sm:w-auto font-serif text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight text-[#146B53] dark:text-[#6FD3B3] leading-none [font-variant-numeric:lining-nums_tabular-nums]">
                  {stat.value}
                </dd>
              </div>
            ))}
          </dl>

          <div className="mt-10 md:mt-12 pt-8 border-t border-[#DDD3BE] dark:border-[#1F3A31] grid grid-cols-1 lg:grid-cols-12 gap-4 lg:gap-14">
            <p className="lg:col-span-5 font-serif text-2xl md:text-3xl font-bold leading-snug text-berry-800 dark:text-berry-300">
              What I built there is what I do now.
            </p>
            <p className="lg:col-span-7 text-base text-ink-600 dark:text-[#B9CCC4] leading-relaxed">
              Now I work with start-up leadership teams on go-to-market, channel strategy and regional expansion across Southeast Asia, India and the Middle East.
            </p>
          </div>
        </section>

        {/* SECTION 2: THE THREE PILLARS (Compact Cards Linking to Dedicated Standalone Pages) */}
        <section className="space-y-8">
          <div>
            <span className="text-xs font-mono uppercase tracking-widest text-[#A3434A] dark:text-[#E8A0A5] font-semibold block mb-2">
              Three Distinct Collaboration Modes
            </span>
            <h2 className="font-serif text-2xl md:text-4xl font-bold text-ink-950 dark:text-white">
              Choose How We Work Together
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {ADVISORY_PILLARS.map((pillar) => {
              const IconComponent = pillar.icon;
              return (
                <div
                  key={pillar.id}
                  className="bg-white dark:bg-[#0F1829] rounded-3xl p-8 border border-[#E2E4E8] dark:border-[#1E293B] shadow-sm flex flex-col justify-between hover:shadow-md transition-shadow group"
                >
                  <div className="space-y-5">
                    {/* Top Row: Badge & Pillar Number */}
                    <div className="flex items-center justify-between">
                      <span
                        className="px-3 py-1 rounded-full text-xs font-mono tracking-widest uppercase font-semibold"
                        style={{ backgroundColor: isDark ? `${pillar.color}25` : pillar.bgPill, color: pillar.color }}
                      >
                        {pillar.badge}
                      </span>
                      <span className="font-mono text-xs font-bold text-muted-400 tabular-nums">
                        {pillar.number}
                      </span>
                    </div>

                    {/* Icon & Title */}
                    <div>
                      
                      <h3 className="font-serif text-xl font-bold text-ink-950 dark:text-white mb-2 leading-snug">
                        {pillar.title}
                      </h3>
                      <p className="text-xs font-mono text-[#64748B] dark:text-[#94A3B8] uppercase tracking-wider">
                        {pillar.focus}
                      </p>
                    </div>

                    {/* Summary */}
                    <p className="text-[15px] text-[#475569] dark:text-[#CBD5E1] leading-relaxed">
                      {pillar.summary}
                    </p>
                  </div>

                  {/* Know More Action Button */}
                  <div className="pt-8">
                    <a
                      href={pillar.path}
                      className="w-full py-3.5 px-6 rounded-full text-white text-xs font-mono tracking-widest uppercase transition-all shadow-md flex items-center justify-center gap-2 group-hover:opacity-95"
                      style={{ backgroundColor: pillar.color }}
                    >
                      KNOW MORE
                      <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-1" />
                    </a>
                  </div>
                </div>
              );
            })}
          </div>
        </section>

        {/* SECTION 3: WHEN FOUNDERS PICK UP THE PHONE (Charcoal Grey / Deep Blue Identity) */}
        <section className="bg-[#0C1427] dark:bg-[#060A12] text-white rounded-3xl p-8 md:p-14 border border-[#1E293B] shadow-2xl">
          <div className="max-w-3xl mb-12">
            <span className="text-xs font-mono uppercase tracking-widest text-[#38BDF8] font-semibold block mb-2">
              Common Inflection Points
            </span>
            <h2 className="font-serif text-2xl md:text-4xl font-bold mb-4">
              When Founders Reach Out
            </h2>
            <p className="text-[15px] md:text-base text-gray-300 leading-relaxed">
              Most advisory conversations do not start in calm weather. They begin when a specific operational bottleneck threatens execution speed or personal clarity.
            </p>
          </div>

          {/* Clean Information Blocks (No Repetitive Buttons) */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-12">
            {BOTTLENECKS.map((b) => (
              <div
                key={b.num}
                className="p-7 rounded-2xl bg-[#111C35]/70 border border-[#1E293B] hover:border-gray-600 transition-colors"
              >
                <span className="text-xs font-mono text-[#38BDF8] block mb-2 font-bold tabular-nums">
                  {b.num}
                </span>
                <h3 className="font-serif text-lg font-bold text-white mb-2">
                  {b.title}
                </h3>
                <p className="text-[15px] text-gray-300 leading-relaxed">
                  {b.description}
                </p>
              </div>
            ))}
          </div>

          {/* Single Unified Action Button */}
          <div className="pt-4 border-t border-[#1E293B] flex flex-col sm:flex-row items-center justify-between gap-6">
            <p className="text-xs font-mono text-gray-400 uppercase tracking-wider text-center sm:text-left">
              Facing one of these bottlenecks right now?
            </p>
            <button
              onClick={scrollToEnquiry}
              className="px-8 py-4 rounded-full bg-[#2563EB] hover:bg-[#1D4ED8] text-white font-mono text-xs tracking-widest uppercase transition-all shadow-lg shadow-blue-500/20 flex items-center gap-2 group"
            >
              Start a Confidential Conversation
              <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
            </button>
          </div>
        </section>

        {/* SECTION 4: MUTUAL FIT & WORKING STYLE (Terracotta Red Identity #BC5259) */}
        <section className="bg-[#BC5259] dark:bg-[#2A1417] text-white rounded-3xl p-8 md:p-14 shadow-xl">
          <div className="max-w-3xl mb-12">
            <span className="text-xs font-mono uppercase tracking-widest text-white font-semibold block mb-2">
              MUTUAL FIT &amp; WORKING STYLE
            </span>
            <h2 className="font-serif text-2xl md:text-4xl font-bold mb-4">
              We will not be a good fit if...
            </h2>
            <p className="text-[15px] md:text-base text-white leading-relaxed">
              Advisory only works when both sides share the same wavelength. I cap my advisory work to two or three founders at a time so I can be genuinely helpful. To protect both our calendars, here is where my approach will not work:
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="bg-[#FAF8F5] dark:bg-[#1C1618] text-ink-950 dark:text-white rounded-2xl p-7 shadow-sm border border-white/20 flex flex-col justify-between">
              <div>
                <span className="text-[11px] font-mono text-[#A3434A] dark:text-berry-400 font-bold block mb-3 uppercase tracking-wider px-2.5 py-1 rounded-full bg-[#BC5259]/10 dark:bg-berry-950/50 border border-[#BC5259]/20 w-fit">
                  NO SLIDE DECKS
                </span>
                <h3 className="font-serif text-lg font-bold mb-3 leading-snug">
                  Pitch Deck Decorators &amp; Buzzword Polishers
                </h3>
                <p className="text-[15px] md:text-base text-[#475569] dark:text-[#CBD5E1] leading-relaxed font-light">
                  If you need an agency to produce glossy 60-slide presentations filled with consulting jargon to appease outsiders, traditional firms are built for that. I work with builders who prefer simple truths, clear unit economics, and one-page decision memos.
                </p>
              </div>
            </div>

            <div className="bg-[#FAF8F5] dark:bg-[#1C1618] text-ink-950 dark:text-white rounded-2xl p-7 shadow-sm border border-white/20 flex flex-col justify-between">
              <div>
                <span className="text-[11px] font-mono text-[#A3434A] dark:text-berry-400 font-bold block mb-3 uppercase tracking-wider px-2.5 py-1 rounded-full bg-[#BC5259]/10 dark:bg-berry-950/50 border border-[#BC5259]/20 w-fit">
                  NO MEETING CULTURES
                </span>
                <h3 className="font-serif text-lg font-bold mb-3 leading-snug">
                  Meeting-First Cultures Equating Motion With Progress
                </h3>
                <p className="text-[15px] md:text-base text-[#475569] dark:text-[#CBD5E1] leading-relaxed font-light">
                  If your leadership culture thrives on eight hours of back-to-back calendar syncs, endless committee sign-offs, and administrative noise, my philosophy will frustrate you. My approach is built on removing meetings so your team can do focused, uninterrupted work.
                </p>
              </div>
            </div>

            <div className="bg-[#FAF8F5] dark:bg-[#1C1618] text-ink-950 dark:text-white rounded-2xl p-7 shadow-sm border border-white/20 flex flex-col justify-between">
              <div>
                <span className="text-[11px] font-mono text-[#A3434A] dark:text-berry-400 font-bold block mb-3 uppercase tracking-wider px-2.5 py-1 rounded-full bg-[#BC5259]/10 dark:bg-berry-950/50 border border-[#BC5259]/20 w-fit">
                  NO YES-MEN
                </span>
                <h3 className="font-serif text-lg font-bold mb-3 leading-snug">
                  Leaders Looking for an Agreeable Echo Chamber
                </h3>
                <p className="text-[15px] md:text-base text-[#475569] dark:text-[#CBD5E1] leading-relaxed font-light">
                  I bring warm quiet courtesy (tehzeeb) and zero ego into every conversation, but I will never tell you what you want to hear just to keep you comfortable. If you are not open to hearing an unvarnished operator assessment of where things are stalling, we will waste each other’s time.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* RESOURCES CALLOUT: link to the free checklist and paid toolkits */}
        <section aria-labelledby="advisory-resources-heading" className="rounded-3xl bg-[#F6F1E7] dark:bg-[#0F211B] border border-[#DDD3BE] dark:border-[#1F3A31] shadow-sm p-8 md:p-12">
          <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-6">
            <div className="max-w-2xl">
              <h2 id="advisory-resources-heading" className="font-serif text-2xl md:text-3xl font-bold text-ink-950 dark:text-white mb-3 leading-snug">
                Resources for founders
              </h2>
              <p className="text-[15px] md:text-base text-[#475569] dark:text-[#CBD5E1] leading-relaxed">
                The free Founder Starter Checklist and my paid operating toolkits now have a home on the{' '}
                <a href="/resources/" className="font-medium text-[#A3124C] dark:text-[#E93B86] underline decoration-berry-600/50 underline-offset-4 hover:decoration-current">
                  Resources page
                </a>
                . Start with the checklist, and get in touch if you would like to go further.
              </p>
            </div>
            <a
              href="/resources/"
              className="inline-flex items-center justify-center gap-2 py-3.5 px-6 rounded-full text-white text-xs font-mono uppercase tracking-widest font-bold bg-[#146B53] hover:bg-[#0E523F] transition-all shadow-md whitespace-nowrap self-start md:self-auto"
            >
              See the resources
              <ArrowRight className="w-3.5 h-3.5" />
            </a>
          </div>
        </section>

        {/* SECTION 5: CONFIDENTIAL INTAKE FORM (With Formspree Sanitisation Fix) */}
        <section id="enquiry" className="bg-white dark:bg-[#0F1829] rounded-3xl p-8 md:p-14 border border-[#E2E4E8] dark:border-[#1E293B] shadow-sm">
          <div className="max-w-2xl mx-auto">
            <div className="text-center mb-10">
              <span className="text-xs font-mono uppercase tracking-widest text-[#A3434A] dark:text-[#E8A0A5] font-semibold block mb-2">
                Confidential Preliminary Review
              </span>
              <h2 className="font-serif text-3xl md:text-4xl font-bold text-ink-950 dark:text-white mb-3">
                Start an Honest Conversation
              </h2>
              <p className="text-[15px] text-[#475569] dark:text-[#94A3B8] leading-relaxed">
                Tell me briefly about where your company stands, which collaboration mode fits best, and where you are feeling friction.
              </p>
            </div>

            {submitted ? (
              <div className="p-8 bg-[#D8F3EC]/50 dark:bg-[#147166]/20 rounded-2xl border border-[#147166]/30 text-center">
                <Sparkles className="w-10 h-10 text-[#147166] mx-auto mb-4" />
                <h3 className="font-serif text-xl font-bold text-ink-950 dark:text-white mb-2">
                  Your note has been received in confidence.
                </h3>
                <p className="text-[15px] text-[#334155] dark:text-[#CBD5E1] leading-relaxed">
                  Thank you for reaching out. I review all incoming enquiries personally and will reply within 48 hours to schedule a confidential preliminary conversation.
                </p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-5">
                {/* Honeypot field for anti-spam (preventing Formspree 422) */}
                <input
                  type="text"
                  name="_hp_company_url"
                  tabIndex={-1}
                  autoComplete="off"
                  value={formData.hp_company_url}
                  onChange={(e) => setFormData({ ...formData, hp_company_url: e.target.value })}
                  style={{ display: 'none', position: 'absolute', opacity: 0, height: 0, width: 0 }}
                />

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label htmlFor="adv-your-name" className="block text-xs font-mono uppercase tracking-wider text-[#475569] dark:text-[#94A3B8] mb-1.5">
                      Your Name *
                    </label>
                    <input id="adv-your-name"
                      type="text"
                      required
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      placeholder="e.g. Priyesh Patel"
                      className="w-full px-4 py-3 rounded-xl bg-[#F8FAFC] dark:bg-[#162342] border border-[#CBD5E1] dark:border-[#334155] text-ink-950 dark:text-white text-sm focus:outline-none focus:ring-2 focus:ring-[#BC5259]"
                    />
                  </div>
                  <div>
                    <label htmlFor="adv-direct-email" className="block text-xs font-mono uppercase tracking-wider text-[#475569] dark:text-[#94A3B8] mb-1.5">
                      Direct Email *
                    </label>
                    <input id="adv-direct-email"
                      type="email"
                      required
                      name="email"
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      placeholder="priyesh@company.com"
                      className="w-full px-4 py-3 rounded-xl bg-[#F8FAFC] dark:bg-[#162342] border border-[#CBD5E1] dark:border-[#334155] text-ink-950 dark:text-white text-sm focus:outline-none focus:ring-2 focus:ring-[#BC5259]"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label htmlFor="adv-company-venture" className="block text-xs font-mono uppercase tracking-wider text-[#475569] dark:text-[#94A3B8] mb-1.5">
                      Company / Venture
                    </label>
                    <input id="adv-company-venture"
                      type="text"
                      value={formData.venture}
                      onChange={(e) => setFormData({ ...formData, venture: e.target.value })}
                      placeholder="Company name or sector"
                      className="w-full px-4 py-3 rounded-xl bg-[#F8FAFC] dark:bg-[#162342] border border-[#CBD5E1] dark:border-[#334155] text-ink-950 dark:text-white text-sm focus:outline-none focus:ring-2 focus:ring-[#BC5259]"
                    />
                  </div>
                  <div>
                    <label htmlFor="adv-collaboration-mode" className="block text-xs font-mono uppercase tracking-wider text-[#475569] dark:text-[#94A3B8] mb-1.5">
                      Collaboration Mode
                    </label>
                    <select id="adv-collaboration-mode"
                      value={formData.advisoryMode}
                      onChange={(e) => setFormData({ ...formData, advisoryMode: e.target.value })}
                      className="w-full px-4 py-3 rounded-xl bg-[#F8FAFC] dark:bg-[#162342] border border-[#CBD5E1] dark:border-[#334155] text-ink-950 dark:text-white text-sm focus:outline-none focus:ring-2 focus:ring-[#BC5259]"
                    >
                      <option value="The Fractional Operator">01 / The Fractional Operator</option>
                      <option value="Entrepreneur in Residence (EIR)">02 / Entrepreneur in Residence (EIR)</option>
                      <option value="A Ben to Your Jules (Founder Confidant)">03 / A Ben to Your Jules (Founder Confidant)</option>
                    </select>
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label htmlFor="adv-current-stage" className="block text-xs font-mono uppercase tracking-wider text-[#475569] dark:text-[#94A3B8] mb-1.5">
                      Current Stage
                    </label>
                    <select id="adv-current-stage"
                      value={formData.stage}
                      onChange={(e) => setFormData({ ...formData, stage: e.target.value })}
                      className="w-full px-4 py-3 rounded-xl bg-[#F8FAFC] dark:bg-[#162342] border border-[#CBD5E1] dark:border-[#334155] text-ink-950 dark:text-white text-sm focus:outline-none focus:ring-2 focus:ring-[#BC5259]"
                    >
                      <option value="Seed">Seed (10-20 people)</option>
                      <option value="Post-Seed / Series A">Post-Seed / Series A (20-50 people)</option>
                      <option value="Series B+">Series B+ (50+ people)</option>
                      <option value="Bootstrapped / Profitable">Bootstrapped / Profitable</option>
                    </select>
                  </div>
                  <div>
                    <label htmlFor="adv-desired-timeline" className="block text-xs font-mono uppercase tracking-wider text-[#475569] dark:text-[#94A3B8] mb-1.5">
                      Desired Timeline
                    </label>
                    <select id="adv-desired-timeline"
                      value={formData.timeline}
                      onChange={(e) => setFormData({ ...formData, timeline: e.target.value })}
                      className="w-full px-4 py-3 rounded-xl bg-[#F8FAFC] dark:bg-[#162342] border border-[#CBD5E1] dark:border-[#334155] text-ink-950 dark:text-white text-sm focus:outline-none focus:ring-2 focus:ring-[#BC5259]"
                    >
                      <option value="Immediate (Next 2-4 weeks)">Immediate (Next 2-4 weeks)</option>
                      <option value="Next Quarter Planning">Next Quarter Planning</option>
                      <option value="Exploratory / Thesis Discussion">Exploratory Discussion</option>
                    </select>
                  </div>
                </div>

                <div>
                  <label htmlFor="adv-what-is-your-primary-bottleneck-or-priority" className="block text-xs font-mono uppercase tracking-wider text-[#475569] dark:text-[#94A3B8] mb-1.5">
                    What is your primary bottleneck or priority? *
                  </label>
                  <textarea id="adv-what-is-your-primary-bottleneck-or-priority"
                    rows={4}
                    required
                    value={formData.bottleneck}
                    onChange={(e) => setFormData({ ...formData, bottleneck: e.target.value })}
                    placeholder="Briefly describe the operational friction, organizational challenge, or decision you are navigating right now."
                    className="w-full px-4 py-3 rounded-xl bg-[#F8FAFC] dark:bg-[#162342] border border-[#CBD5E1] dark:border-[#334155] text-ink-950 dark:text-white placeholder-gray-400 text-sm focus:outline-none focus:ring-2 focus:ring-[#BC5259]"
                  />
                </div>

                {submitError && (
                  <div className="p-3 bg-red-100 dark:bg-red-900/40 border border-red-300 dark:border-red-700/50 rounded-xl text-xs text-red-800 dark:text-red-200 flex items-center gap-2">
                    <AlertCircle className="w-4 h-4 shrink-0" />
                    <span>{submitError}</span>
                  </div>
                )}

                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full py-4 rounded-xl bg-[#BC5259] hover:bg-[#a6454c] text-white font-mono text-xs tracking-widest uppercase transition-all shadow-lg flex items-center justify-center gap-2 group"
                >
                  {isSubmitting ? 'Sending Enquiry...' : 'Submit Confidential Enquiry'}
                  <Send className="w-4 h-4 transition-transform group-hover:translate-x-1" />
                </button>
              </form>
            )}
          </div>
        </section>
        {/* Authentic Advisory Page Footer Callout Banner */}
        <div className="mt-20 p-8 sm:p-14 rounded-3xl bg-[#180F13] border border-[#3A1E29] shadow-2xl overflow-hidden relative text-white flex flex-col md:flex-row items-center justify-between gap-8">
          <div className="relative z-10 max-w-xl space-y-4">
            <div className="flex items-center gap-2 text-xs font-mono tracking-widest font-bold text-rose-400 uppercase">
              <span>ON OPERATIONAL PERSPECTIVE</span>
            </div>
            <blockquote className="font-serif not-italic text-2xl sm:text-3xl font-bold leading-snug text-white">
              &quot;In boardroom storms and founder bottlenecks, the greatest asset is not a clever slide deck. It is an experienced, calm voice that refuses to panic.&quot;
            </blockquote>
            <p className="text-[15px] sm:text-base text-rose-200/80 font-light leading-relaxed">
              A Ben to your Jules: confidential founder counsel, zero corporate theatre, and the quiet courage to make bold moves with steady backing.
            </p>
          </div>
          <div className="w-56 sm:w-72 shrink-0 flex items-center justify-center">
            <Img sizes="(min-width: 640px) 288px, 224px" 
              src="/footer/footer-chess-compass.png" 
              alt="" 
              className="w-full h-auto object-contain"
              onError={(e) => { e.currentTarget.src = "/footer/footer-chess-compass.jpg"; }}
            />
          </div>
        </div>
      </div>
    </div>
  );
}
