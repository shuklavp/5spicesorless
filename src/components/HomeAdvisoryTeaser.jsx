// src/components/HomeAdvisoryTeaser.jsx
import React, { useState, useEffect } from 'react';
import { ArrowUpRight, ChevronLeft, ChevronRight } from 'lucide-react';
import Img from './Img.jsx';

const PILLARS = [
  {
    pillarNum: "WORKING PARTNER",
    titlePrefix: "A Working",
    titleHighlight: "Partner.",
    highlightColor: "text-emerald-300",
    description: "Cutting away unnecessary meetings and slide decks to help your team focus on the actual work. Practical, day-to-day guidance that turns plans into steady progress without extra executive overhead.",
    cardBg: "bg-[#0E3A2F] dark:bg-[#0A2D24]",
    cardBorder: "border-[#1E604F] dark:border-[#194E40]",
    accentGlow: "bg-emerald-400/15",
    buttonBg: "bg-white hover:bg-emerald-50 text-[#0E3A2F]",
    activeTabClass: "bg-white border-white text-[#0E3A2F]",
    image: "/illustrations/working-partner-table-dark.png",
    imageAlt: "Two wooden chairs pulled up beside a clear worktable with an open notebook and two mugs"
  },
  {
    pillarNum: "TESTING GROUND",
    titlePrefix: "Testing New",
    titleHighlight: "Ground.",
    highlightColor: "text-sky-300",
    description: "Testing early business ideas and talking directly to customers before you commit major funds. We make sure the foundation is solid before your team spends months building the wrong thing.",
    cardBg: "bg-[#122B5E] dark:bg-[#0D214A]",
    cardBorder: "border-[#254D96] dark:border-[#1D3E7A]",
    accentGlow: "bg-sky-400/15",
    buttonBg: "bg-white hover:bg-sky-50 text-[#122B5E]",
    activeTabClass: "bg-white border-white text-[#122B5E]",
    image: "/illustrations/eir-blueprint-dark.png",
    imageAlt: "Architectural Blueprint Linework"
  },
  {
    pillarNum: "FOUNDER COUNSEL",
    titlePrefix: "A Ben to Your",
    titleHighlight: "Jules.",
    highlightColor: "text-rose-300",
    description: "Like Robert De Niro in The Intern, a calm, experienced friend in your corner. Honest, private conversations when you need a clear head to talk through difficult decisions, with no politics.",
    cardBg: "bg-[#4A152C] dark:bg-[#3A1023]",
    cardBorder: "border-[#78264A] dark:border-[#611E3B]",
    accentGlow: "bg-rose-400/15",
    buttonBg: "bg-white hover:bg-rose-50 text-[#4A152C]",
    activeTabClass: "bg-white border-white text-[#4A152C]",
    image: "/illustrations/confidant-study-dark.png",
    imageAlt: "Quiet Study Armchairs"
  }
];

export default function HomeAdvisoryTeaser() {
  const [activeIndex, setActiveIndex] = useState(2); // Default to Ben to Jules

  useEffect(() => {
    const timer = setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % PILLARS.length);
    }, 8500);
    return () => clearInterval(timer);
  }, []);

  const active = PILLARS[activeIndex];

  return (
    <section className="py-20 px-6 md:px-12 bg-white dark:bg-canvas-dark border-t border-canvas-border dark:border-canvas-darkBorder transition-colors duration-300">
      <div className="max-w-6xl mx-auto">
        <div
          className={`edge-lit relative rounded-3xl ${active.cardBg} border-2 ${active.cardBorder} shadow-2xl overflow-hidden p-8 sm:p-12 lg:p-14 text-white min-h-[460px] flex flex-col justify-between transition-colors duration-700`}
        >
          {/* Subtle Ambient Radial Light Behind Artwork */}
          <div
            aria-hidden="true"
            className={`pointer-events-none absolute -right-24 -top-24 w-[460px] h-[460px] rounded-full blur-[120px] transition-colors duration-700 ${active.accentGlow}`}
          />

          {/* Main 2-Column Editorial Layout: all 3 slides stacked in one grid cell so the card
              always takes the height of the tallest slide (no jump when slides change) */}
          <div className="relative z-10 grid my-auto">
            {PILLARS.map((p, idx) => {
              const isActive = idx === activeIndex;
              return (
                <div
                  key={p.pillarNum}
                  aria-hidden={!isActive}
                  {...(!isActive ? { inert: '' } : {})}
                  className={`col-start-1 row-start-1 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center transition-opacity duration-500 ${
                    isActive ? 'opacity-100' : 'opacity-0 invisible pointer-events-none'
                  }`}
                >
                  <div className="lg:col-span-6 space-y-5">
                    <h2 className="font-serif text-3xl sm:text-5xl font-black text-white leading-[1.1]">
                      {p.titlePrefix}
                      <br />
                      <span className={`${p.highlightColor} italic`}>
                        {p.titleHighlight}
                      </span>
                    </h2>

                    <p className="text-base sm:text-lg text-white/90 font-serif leading-relaxed max-w-lg">
                      {p.description}
                    </p>
                  </div>

                  <div className="lg:col-span-6 flex items-center justify-center lg:justify-end select-none">
                    <div
                      className="w-full max-w-lg lg:max-w-none flex items-center justify-center"
                      style={{
                        WebkitMaskImage: 'linear-gradient(to right, transparent 0%, rgba(0,0,0,0.85) 12%, black 26%, black 100%)',
                        maskImage: 'linear-gradient(to right, transparent 0%, rgba(0,0,0,0.85) 12%, black 26%, black 100%)',
                      }}
                    >
                      <Img
                        sizes="(min-width: 1024px) 560px, 90vw"
                        eager
                        src={p.image}
                        alt={isActive ? p.imageAlt : ''}
                        className="w-full h-auto max-h-[300px] sm:max-h-[330px] object-contain opacity-95"
                      />
                    </div>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Bottom Control Bar */}
          <div className="relative z-10 pt-6 mt-8 border-t border-white/15 flex flex-wrap items-center justify-between gap-4">
            {/* Left: Navigation Tabs */}
            <div className="flex flex-wrap items-center gap-2">
              {PILLARS.map((p, idx) => (
                <button
                  key={p.pillarNum}
                  type="button"
                  onClick={() => setActiveIndex(idx)}
                  aria-pressed={activeIndex === idx}
                  className={`px-4 py-2 rounded-full border text-xs font-mono uppercase tracking-wider font-semibold transition-colors cursor-pointer ${
                    activeIndex === idx
                      ? `${p.activeTabClass} shadow-md`
                      : 'bg-white/10 border-white/25 text-white/85 hover:bg-white/20 hover:text-white'
                  }`}
                >
                  {p.pillarNum}
                </button>
              ))}
            </div>

            {/* Right: CTA & Controls */}
            <div className="flex items-center gap-3">
              <a
                href="/advisory/"
                className={`inline-flex items-center gap-2 px-7 py-2.5 rounded-full ${active.buttonBg} text-xs font-mono uppercase tracking-widest font-bold transition-[transform,background-color,color,box-shadow] shadow-md hover:scale-[1.02]`}
              >
                <span>See Advisory Options</span>
                <ArrowUpRight className="w-4 h-4" />
              </a>

              <div className="flex items-center gap-1.5 ml-1">
                <button
                  type="button"
                  onClick={() => setActiveIndex((prev) => (prev === 0 ? PILLARS.length - 1 : prev - 1))}
                  className="p-2 rounded-full bg-white/10 border border-white/25 hover:bg-white/20 text-white transition-colors cursor-pointer"
                  aria-label="Previous Slide"
                >
                  <ChevronLeft className="w-4 h-4" />
                </button>
                <button
                  type="button"
                  onClick={() => setActiveIndex((prev) => (prev + 1) % PILLARS.length)}
                  className="p-2 rounded-full bg-white/10 border border-white/25 hover:bg-white/20 text-white transition-colors cursor-pointer"
                  aria-label="Next Slide"
                >
                  <ChevronRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
