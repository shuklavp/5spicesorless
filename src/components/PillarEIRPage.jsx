import React, { useState } from "react";
import { ArrowLeft, Check, Send, ShieldCheck, X } from "lucide-react";
import { FORM_ENDPOINTS } from '../config/forms';
import Img from './Img.jsx';

const FORMSPREE_ENDPOINT = FORM_ENDPOINTS.advisory;

export default function PillarEIRPage({ onNavigate, isDark }) {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    fund: "",
    rhythm: "Immediate (Next 2 to 4 weeks)",
    thesis: "",
    _hp_company_url: ""
  });
  const [submitStatus, setSubmitStatus] = useState(null);
  const [errorMessage, setErrorMessage] = useState("");

  const handleChange = (e) => {
    setFormData(prev => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (formData._hp_company_url) return;

    setSubmitStatus("submitting");
    setErrorMessage("");

    try {
      const response = await fetch(FORMSPREE_ENDPOINT, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "Accept": "application/json"
        },
        body: JSON.stringify({
          form_type: 'advisory',
          _subject: 'New Advisory Enquiry: ' + formData.name + ' (' + "Pillar 02 - Testing Ground" + ')',
          source: "Pillar 02 - Testing Ground",
          name: formData.name,
          email: formData.email,
          fund_or_studio: formData.fund,
          collaboration_rhythm: formData.rhythm,
          thesis_or_opportunity: formData.thesis
        })
      });

      if (response.ok) {
        setSubmitStatus("success");
        setFormData({
          name: "",
          email: "",
          fund: "",
          rhythm: "Immediate (Next 2 to 4 weeks)",
          thesis: "",
          _hp_company_url: ""
        });
      } else {
        const errorData = await response.json();
        setErrorMessage(errorData.error || "Unable to submit enquiry right now. Please try again or reach out directly.");
        setSubmitStatus("error");
      }
    } catch (err) {
      setErrorMessage("Network error. Please check your connection and try again.");
      setSubmitStatus("error");
    }
  };

  return (
    <div className="min-h-dvh bg-[#FAF8F5] dark:bg-[#080D18] text-[#1A1A1A] dark:text-[#E8EDF5] font-serif selection:bg-[#5B3DF5]/20 selection:text-[#111111]">
      
      {/* 1. ATMOSPHERIC ARCHITECTURAL BANNER (OXFORD NAVY & BLUEPRINT DRAFTING) */}
      <section className="relative w-full bg-[#090E1D] text-white pt-32 pb-24 px-6 md:px-12 lg:px-16 overflow-hidden border-b border-[#1E263D]">
        <div className="absolute inset-0 pointer-events-none flex justify-end overflow-hidden">
          <Img eager sizes="1400px"
            src="/illustrations/eir-blueprint-dark.png"
            onError={(e) => { e.currentTarget.src = "/work-sketch.jpeg"; }}
            alt=""
            className="h-full w-auto max-w-none object-contain object-right-bottom opacity-85 lg:opacity-95"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-[#090E1D] via-[#090E1D]/80 via-40% to-transparent" />
          <div className="absolute inset-0 bg-gradient-to-t from-[#090E1D] via-transparent to-[#090E1D]/50" />
        </div>

        <div className="relative max-w-5xl mx-auto z-10">
          <a href="/advisory/" className="inline-flex items-center gap-2 font-mono text-[11px] tracking-widest uppercase text-white/60 hover:text-white transition-colors mb-8 group cursor-pointer">
            <ArrowLeft className="w-3.5 h-3.5 transition-transform group-hover:-translate-x-1" />
            <span>Back to Advisory Overview</span>
          </a>


          <h1 className="font-serif text-5xl sm:text-6xl md:text-7xl font-bold tracking-tight text-white dark:text-[#E8EDF5] mb-6 leading-[1.05]">
            Testing New <span className="italic font-normal font-serif text-[#818CF8]">Ground</span>.
          </h1>

          <p className="font-serif text-xl sm:text-2xl text-white/80 max-w-2xl leading-relaxed mb-10">
            Testing early business ideas and talking directly to customers before you commit major capital or engineering resources.
          </p>

          <div className="bg-[#0E152B]/85 backdrop-blur-md border-l-2 border-[#818CF8] p-6 max-w-2xl rounded-r-xl shadow-lg">
            <p className="font-serif italic text-lg text-white/90 leading-relaxed">
              &ldquo;The most expensive mistake in venture building is scaling an idea before checking whether customers really have the problem.&rdquo;
            </p>
          </div>
        </div>
      </section>

      {/* 2. OPERATOR PROOF RIBBON */}
      

      {/* 3. GROUND TRUTH & PHILOSOPHY */}
      <section className="py-20 px-6 md:px-12 lg:px-16 max-w-5xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-12 lg:gap-16 items-start">
          <div className="md:col-span-6">
            <h2 className="font-serif text-3xl sm:text-4xl font-bold tracking-tight text-[#111111] dark:text-[#E8EDF5] mb-6 leading-snug">
              The pitch deck versus what customers actually do.
            </h2>
            <div className="font-serif text-lg text-[#2B2927] dark:text-slate-200 leading-relaxed space-y-4">
              <p>
                In early venture building, slide decks can make almost any business model appear compelling. Spreadsheets calculate addressable markets in the billions, and prototypes look dazzling in pitch meetings. But once institutional capital is committed, companies often discover that polite enthusiasm does not translate into willingness to pay.
              </p>
              <p>
                Founders frequently burn precious runway building complex delivery systems before checking the basics: unit margins, how hard the product is to distribute, and real-world compliance. By the time the flaw is discovered, the venture is too heavy to pivot cleanly.
              </p>
            </div>
          </div>

          <div className="md:col-span-6 md:border-l md:border-[#EAE5DF] dark:md:border-slate-800 md:pl-12">
            <h2 className="font-serif text-3xl sm:text-4xl font-bold tracking-tight text-[#111111] dark:text-[#E8EDF5] mb-6 leading-snug">
              An operator's hard look.
            </h2>
            <div className="font-serif text-lg text-[#2B2927] dark:text-slate-200 leading-relaxed space-y-4">
              <p>
                I created a new utility sub-metering category in India, raised institutional funding from Macquarie, and dealt with difficult supply chains and regulations. Now I work with venture studios and funds to test ideas before serious money goes in.
              </p>
              <p>
                We do not rely on theory. We talk to customers in the field, test unit economics, look at what the operation really depends on, and plan a lean way to run it. That way the money follows what customers have actually shown.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 4. TANGIBLE DELIVERABLES */}
      <section className="w-full bg-white dark:bg-[#0F1829] py-20 px-6 md:px-12 lg:px-16 border-y border-[#EAE5DF] dark:border-slate-800">
        <div className="max-w-5xl mx-auto">
          <div className="mb-14">
            <h2 className="font-serif text-4xl sm:text-5xl font-bold tracking-tight text-[#111111] dark:text-[#E8EDF5]">
              What we test together.
            </h2>
            <p className="font-serif text-xl text-[#55524E] dark:text-slate-400 mt-3 max-w-2xl">
              Practical checks to run before writing institutional cheques.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-12">
            <div className="border-t-2 border-[#111111] dark:border-slate-500 pt-6">
              <h3 className="font-serif text-2xl font-bold text-[#111111] dark:text-[#E8EDF5] mb-3">
                Customer Problem Validation
              </h3>
              <p className="font-serif text-base text-[#44403C] dark:text-slate-300 leading-relaxed">
                Direct interviews and pilots with target buyers to determine genuine willingness to pay, separating polite feedback from urgent commercial demand before building.
              </p>
            </div>

            <div className="border-t-2 border-[#111111] dark:border-slate-500 pt-6">
              <h3 className="font-serif text-2xl font-bold text-[#111111] dark:text-[#E8EDF5] mb-3">
                Category Creation Stress-Testing
              </h3>
              <p className="font-serif text-base text-[#44403C] dark:text-slate-300 leading-relaxed">
                Rigorous analysis of regulatory hurdles, supply chains, hardware/software interfaces, and pricing defensibility against incumbents.
              </p>
            </div>

            <div className="border-t-2 border-[#111111] dark:border-slate-500 pt-6">
              <h3 className="font-serif text-2xl font-bold text-[#111111] dark:text-[#E8EDF5] mb-3">
                Lean Operating Architecture
              </h3>
              <p className="font-serif text-base text-[#44403C] dark:text-slate-300 leading-relaxed">
                Designing capital-efficient 0-to-1 operational roadmaps, milestone criteria, and early team profiles that prioritise speed over headcounts.
              </p>
            </div>

            <div className="border-t-2 border-[#111111] dark:border-slate-500 pt-6">
              <h3 className="font-serif text-2xl font-bold text-[#111111] dark:text-[#E8EDF5] mb-3">
                Frank Committee Reports
              </h3>
              <p className="font-serif text-base text-[#44403C] dark:text-slate-300 leading-relaxed">
                Unvarnished evaluation memos for investment committees, providing realistic risk assessments, unit economics projections, and clear go/no-go verdicts.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 5. FIT MATRIX */}
      <section className="py-20 px-6 md:px-12 lg:px-16 max-w-5xl mx-auto">
        <div className="mb-12">
          <h2 className="font-serif text-3xl sm:text-4xl font-bold tracking-tight text-[#111111] dark:text-[#E8EDF5]">
            Who this suits.
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 bg-white dark:bg-[#0F1829] rounded-3xl p-8 sm:p-10 border border-[#EAE5DF] dark:border-slate-800 shadow-sm">
          <div className="space-y-6">
            <div className="flex items-center gap-2 pb-4 border-b border-[#EAE5DF] dark:border-slate-800">
              <span className="w-2.5 h-2.5 rounded-full bg-emerald-600" />
              <h3 className="font-mono text-xs font-bold uppercase tracking-wider text-emerald-800 dark:text-emerald-300">
                Best Suited For
              </h3>
            </div>
            <ul className="space-y-4">
              <li className="flex items-start gap-3">
                <Check className="w-5 h-5 text-emerald-600 dark:text-emerald-400 mt-0.5 shrink-0" />
                <span className="font-serif text-base text-[#2B2927] dark:text-slate-200">
                  Venture studios incubating complex physical-digital or operational models.
                </span>
              </li>
              <li className="flex items-start gap-3">
                <Check className="w-5 h-5 text-emerald-600 dark:text-emerald-400 mt-0.5 shrink-0" />
                <span className="font-serif text-base text-[#2B2927] dark:text-slate-200">
                  Early-stage funds needing seasoned operator due diligence on founders.
                </span>
              </li>
              <li className="flex items-start gap-3">
                <Check className="w-5 h-5 text-emerald-600 dark:text-emerald-400 mt-0.5 shrink-0" />
                <span className="font-serif text-base text-[#2B2927] dark:text-slate-200">
                  Family offices seeking pragmatic validation before writing cheques.
                </span>
              </li>
            </ul>
          </div>

          <div className="space-y-6 md:border-l md:border-[#EAE5DF] dark:md:border-slate-800 md:pl-8">
            <div className="flex items-center gap-2 pb-4 border-b border-[#EAE5DF] dark:border-slate-800">
              <span className="w-2.5 h-2.5 rounded-full bg-[#BC5259]" />
              <h3 className="font-mono text-xs font-bold uppercase tracking-wider text-[#A3434A] dark:text-[#E8A0A5]">
                Not Intended For
              </h3>
            </div>
            <ul className="space-y-4">
              <li className="flex items-start gap-3">
                <X className="w-5 h-5 text-[#A3434A] dark:text-[#E8A0A5] mt-0.5 shrink-0" />
                <span className="font-serif text-base text-[#55524E] dark:text-slate-400">
                  Pure speculative trend investing without underlying unit economics.
                </span>
              </li>
              <li className="flex items-start gap-3">
                <X className="w-5 h-5 text-[#A3434A] dark:text-[#E8A0A5] mt-0.5 shrink-0" />
                <span className="font-serif text-base text-[#55524E] dark:text-slate-400">
                  Programmes looking for high-volume academic lectures rather than field work.
                </span>
              </li>
              <li className="flex items-start gap-3">
                <X className="w-5 h-5 text-[#A3434A] dark:text-[#E8A0A5] mt-0.5 shrink-0" />
                <span className="font-serif text-base text-[#55524E] dark:text-slate-400">
                  Teams seeking validation for preconceived narratives without open enquiry.
                </span>
              </li>
            </ul>
          </div>
        </div>
      </section>

      {/* 6. INQUIRY FORM */}
      <section id="inquiry" className="py-20 px-6 md:px-12 lg:px-16 max-w-4xl mx-auto">
        <div className="bg-white dark:bg-[#0F1829] rounded-3xl p-8 sm:p-12 border border-[#EAE5DF] dark:border-slate-800 shadow-md relative overflow-hidden">
          <div className="text-center max-w-2xl mx-auto mb-10">
            <h2 className="font-serif text-3xl sm:text-4xl font-bold tracking-tight text-[#111111] dark:text-[#E8EDF5]">
              Explore an EIR or Studio Collaboration
            </h2>
            <p className="font-serif text-base text-[#55524E] dark:text-slate-400 mt-3">
              If your studio or fund is preparing to incubate a venture or stress-test an existing thesis, let us discuss how working together can protect capital and get to the truth about customers sooner.
            </p>
          </div>

          {submitStatus === "success" ? (
            <div className="bg-[#FAF8F5] dark:bg-[#080D18] border border-emerald-300 dark:border-emerald-800 rounded-2xl p-8 text-center">
              <div className="w-12 h-12 rounded-full bg-emerald-100 dark:bg-emerald-900/50 text-emerald-700 dark:text-emerald-300 flex items-center justify-center mx-auto mb-4">
                <ShieldCheck className="w-6 h-6" />
              </div>
              <h3 className="font-serif text-2xl font-bold text-[#111111] dark:text-[#E8EDF5] mb-2">Enquiry Received</h3>
              <p className="font-serif text-base text-[#55524E] dark:text-slate-400 max-w-md mx-auto">
                Thank you. Your enquiry remains strictly confidential. I review every submission personally and will respond within 24 to 48 hours.
              </p>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-6">
              <input
                type="text"
                name="_hp_company_url"
                value={formData._hp_company_url}
                onChange={handleChange}
                className="hidden"
                tabIndex="-1"
                autoComplete="off"
              />

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                <div>
                  <label htmlFor="eir-your-name" className="block font-mono text-xs uppercase tracking-wider text-[#55524E] dark:text-slate-400 mb-2">
                    Your Name *
                  </label>
                  <input id="eir-your-name"
                    type="text"
                    name="name"
                    required
                    value={formData.name}
                    onChange={handleChange}
                    placeholder="e.g. Vikram Singhal"
                    className="w-full px-4 py-3 rounded-xl border border-[#D5CEC5] dark:border-slate-700 focus:outline-none focus:ring-2 focus:ring-[#5B3DF5] focus:border-transparent font-serif bg-[#FAF8F5]/50 dark:bg-[#080D18] text-base text-[#111111] dark:text-[#E8EDF5]"
                  />
                </div>

                <div>
                  <label htmlFor="eir-direct-email" className="block font-mono text-xs uppercase tracking-wider text-[#55524E] dark:text-slate-400 mb-2">
                    Direct Email *
                  </label>
                  <input id="eir-direct-email"
                    type="email"
                    name="email"
                    required
                    value={formData.email}
                    onChange={handleChange}
                    placeholder="vikram@venturefund.com"
                    className="w-full px-4 py-3 rounded-xl border border-[#D5CEC5] dark:border-slate-700 focus:outline-none focus:ring-2 focus:ring-[#5B3DF5] focus:border-transparent font-serif bg-[#FAF8F5]/50 dark:bg-[#080D18] text-base text-[#111111] dark:text-[#E8EDF5]"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                <div>
                  <label htmlFor="eir-fund-studio-name" className="block font-mono text-xs uppercase tracking-wider text-[#55524E] dark:text-slate-400 mb-2">
                    Fund / Studio Name
                  </label>
                  <input id="eir-fund-studio-name"
                    type="text"
                    name="fund"
                    value={formData.fund}
                    onChange={handleChange}
                    placeholder="Fund or studio name"
                    className="w-full px-4 py-3 rounded-xl border border-[#D5CEC5] dark:border-slate-700 focus:outline-none focus:ring-2 focus:ring-[#5B3DF5] focus:border-transparent font-serif bg-[#FAF8F5]/50 dark:bg-[#080D18] text-base text-[#111111] dark:text-[#E8EDF5]"
                  />
                </div>

                <div>
                  <label htmlFor="eir-collaboration-rhythm" className="block font-mono text-xs uppercase tracking-wider text-[#55524E] dark:text-slate-400 mb-2">
                    Collaboration Rhythm
                  </label>
                  <select id="eir-collaboration-rhythm"
                    name="rhythm"
                    value={formData.rhythm}
                    onChange={handleChange}
                    className="w-full px-4 py-3 rounded-xl border border-[#D5CEC5] dark:border-slate-700 focus:outline-none focus:ring-2 focus:ring-[#5B3DF5] focus:border-transparent font-serif bg-[#FAF8F5]/50 dark:bg-[#080D18] text-base text-[#111111] dark:text-[#E8EDF5]"
                  >
                    <option value="Immediate (Next 2 to 4 weeks)">Immediate (Next 2 to 4 weeks)</option>
                    <option value="Upcoming Quarter">Upcoming Quarter</option>
                    <option value="Exploratory Due Diligence">Exploratory Due Diligence</option>
                  </select>
                </div>
              </div>

              <div>
                <label htmlFor="eir-thesis-or-opportunity-under-review" className="block font-mono text-xs uppercase tracking-wider text-[#55524E] dark:text-slate-400 mb-2">
                  Thesis or Opportunity Under Review *
                </label>
                <textarea id="eir-thesis-or-opportunity-under-review"
                  name="thesis"
                  required
                  rows={4}
                  value={formData.thesis}
                  onChange={handleChange}
                  placeholder="Briefly describe the category, business model, or operational bottleneck under review."
                  className="w-full px-4 py-3 rounded-xl border border-[#D5CEC5] dark:border-slate-700 focus:outline-none focus:ring-2 focus:ring-[#5B3DF5] focus:border-transparent font-serif bg-[#FAF8F5]/50 dark:bg-[#080D18] text-base text-[#111111] dark:text-[#E8EDF5]"
                />
              </div>

              {errorMessage && (
                <div className="p-4 rounded-xl bg-rose-50 dark:bg-rose-950/40 border border-rose-200 dark:border-rose-900 text-rose-700 dark:text-rose-300 font-serif text-sm">
                  {errorMessage}
                </div>
              )}

              <button
                type="submit"
                disabled={submitStatus === "submitting"}
                className="w-full py-4 rounded-xl bg-[#5B3DF5] hover:bg-[#482ee0] text-white font-mono text-xs uppercase tracking-widest font-bold transition-[transform,background-color,color,box-shadow] shadow-md flex items-center justify-center gap-2 cursor-pointer disabled:opacity-50"
              >
                <span>{submitStatus === "submitting" ? "Sending..." : "Request a Conversation"}</span>
                <Send className="w-4 h-4" />
              </button>
            </form>
          )}
        </div>
      </section>

    </div>
  );
}
