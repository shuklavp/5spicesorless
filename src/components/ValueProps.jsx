// src/components/ValueProps.jsx
import React, { useState } from 'react';
import { ArrowRight, BookOpen, UtensilsCrossed, Briefcase } from 'lucide-react';

const DESKS = [
  {
    id: 'life',
    path: '/life/',
    number: '01',
    kicker: 'LIFE',
    title: 'Life, Relationships, & Perspective',
    summary:
      'Life teaches us through observation, patience and warmth, usually without much fuss. I do not write to give romantic advice or pretend to be wise. I write about what growing up in a not-so-big city of Lucknow, learning the nuances of communication and tehzeeb, raising a daughter, and building things from scratch have taught me about becoming a kinder human being. Simple reflections on patience, fatherhood, and keeping your dignity intact.',
    expectations: [
      'Why everyone should fall in love at least once in their lifetime',
      'Long devotion and arranged partnerships',
      'Keeping everyday life uncomplicated',
    ],
    cadence: 'EVERY TWO WEEKS',
    cta: 'The Life Desk',
    cardBg: 'bg-[#EDF6F0] dark:bg-gradient-to-b dark:from-[#0F3822] dark:via-[#0B2A1A] dark:to-[#071D12]',
    border: 'border-[#BFDCCB] hover:border-[#1F7A4D] dark:border-[#1E5E3A]/60 dark:hover:border-emerald-400',
    watermarkColor: 'text-[#1F7A4D]/10 dark:text-emerald-400/15',
    kickerColor: 'text-[#14603C] dark:text-emerald-400',
    titleColor: 'text-[#0F172A] dark:text-white',
    bodyColor: 'text-[#334155] dark:text-emerald-100/80',
    bulletColor: 'text-[#1F7A4D] dark:text-emerald-400',
    ruleColor: 'border-[#C9E2D3] dark:border-white/10',
    dotColor: 'bg-[#1F7A4D]/50 dark:bg-white/40',
    cadenceColor: 'text-[#3F5249] dark:text-white/70',
    iconColor: 'text-[#1F7A4D] dark:text-white',
    arrowBg: 'bg-[#1F7A4D] hover:bg-[#186339] text-white dark:bg-emerald-500 dark:hover:bg-emerald-400 dark:text-emerald-950',
    icon: BookOpen,
  },
  {
    id: 'food',
    path: '/food/',
    number: '02',
    kicker: 'FOOD',
    title: 'Comfort Food, 5 Spices or Less',
    summary:
      'In Lucknow, where I come from, the nose makes the final judgement before the tongue ever gets a turn. Good food does not need thirty jars of spices. It needs good aroma, deliberate heat, and simple steps. I cook purely for the joy of it, using five spices or fewer. Every fortnight, I share one simple, comforting recipe that anyone can master.',
    expectations: [
      'One foolproof, tested recipe every fortnight',
      'Getting the five spices right, from cumin to the aromatics',
      'How cooking something simple can settle a busy mind',
    ],
    cadence: 'FORTNIGHTLY RECIPE',
    cta: 'The Food Desk',
    cardBg: 'bg-[#FBF3E4] dark:bg-gradient-to-b dark:from-[#221611] dark:via-[#170E0A] dark:to-[#0D0705]',
    border: 'border-[#E8D3AE] hover:border-[#B45309] dark:border-[#4A2E1F] dark:hover:border-amber-500/80',
    watermarkColor: 'text-[#B45309]/10 dark:text-amber-500/10',
    kickerColor: 'text-[#8A4B08] dark:text-amber-400',
    titleColor: 'text-[#0F172A] dark:text-white',
    bodyColor: 'text-[#3F3A33] dark:text-amber-100/80',
    bulletColor: 'text-[#B45309] dark:text-amber-400',
    ruleColor: 'border-[#EBD9BA] dark:border-white/10',
    dotColor: 'bg-[#B45309]/50 dark:bg-white/40',
    cadenceColor: 'text-[#5A4A36] dark:text-white/70',
    iconColor: 'text-[#B45309] dark:text-white',
    arrowBg: 'bg-[#B45309] hover:bg-[#92400E] text-white dark:bg-amber-500 dark:hover:bg-amber-400 dark:text-stone-950',
    icon: UtensilsCrossed,
  },
  {
    id: 'work',
    path: '/work/',
    number: '03',
    kicker: 'WORK',
    title: 'Career, Startups & Boardrooms',
    summary:
      'Thirty years of building companies, looking after teams, and learning what lasts. I started by putting computers together in my Lucknow bedroom. Since then I have sat through boardroom conversations, scaled hardware startups, and managed clean exits. I have seen what works and what is pure theatre. I share a weekly note on careers, practical leadership, and the work that actually matters.',
    expectations: [
      'Dealing with office politics and growing your career',
      'Building from zero: customer acquisition, hiring, and unit economics',
      'Investor relations, board dynamics, and the discipline of clean exits',
    ],
    cadence: 'WEEKLY NOTE ON SUNDAY',
    cta: 'The Work Desk',
    cardBg: 'bg-[#EAF1FA] dark:bg-gradient-to-b dark:from-[#132238] dark:via-[#0D1829] dark:to-[#070D17]',
    border: 'border-[#C3D5EC] hover:border-[#1D5FA8] dark:border-[#223B61]/60 dark:hover:border-cyan-400',
    watermarkColor: 'text-[#1D5FA8]/10 dark:text-cyan-400/15',
    kickerColor: 'text-[#174E8C] dark:text-cyan-400',
    titleColor: 'text-[#0F172A] dark:text-white',
    bodyColor: 'text-[#334155] dark:text-slate-300',
    bulletColor: 'text-[#1D5FA8] dark:text-cyan-400',
    ruleColor: 'border-[#CBDCF0] dark:border-white/10',
    dotColor: 'bg-[#1D5FA8]/50 dark:bg-white/40',
    cadenceColor: 'text-[#3B4A60] dark:text-white/70',
    iconColor: 'text-[#1D5FA8] dark:text-white',
    arrowBg: 'bg-[#1D5FA8] hover:bg-[#174E8C] text-white dark:bg-cyan-500 dark:hover:bg-cyan-400 dark:text-slate-950',
    icon: Briefcase,
  },
];

export default function ValueProps({ onNavigate }) {
  const [hoveredIndex, setHoveredIndex] = useState(null);

  const handleCircleClick = (e, path) => {
    e.stopPropagation();
    if (onNavigate) {
      onNavigate(path);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  return (
    <section id="philosophy" className="py-24 px-6 md:px-12 bg-[#F4F6F9] dark:bg-canvas-dark relative border-t border-canvas-border dark:border-canvas-darkBorder transition-colors duration-300">
      <div className="max-w-6xl mx-auto">
        
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6">
          <div className="space-y-3">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-14 items-center mb-16 md:mb-20">
          <div className="lg:col-span-5">
            <h2 className="font-serif text-5xl sm:text-6xl md:text-7xl leading-[0.98] tracking-tight text-[#111111] dark:text-white">
              What You <span className="italic font-normal font-serif text-[#D4186C] dark:text-berry-500">Will</span>
              <br />
              Find Here.
            </h2>
          </div>
          <div className="lg:col-span-7">
            <p className="font-serif text-xl sm:text-2xl text-[#2B2927] dark:text-slate-200 leading-[1.65] max-w-2xl">
              Everything here comes from personal experience:{" "}
              <span className="text-[#B85028] dark:text-[#E8895F] underline decoration-[#B85028]/60 dark:decoration-[#E8895F]/60 decoration-[1.5px] underline-offset-4 font-medium">
                thirty years
              </span>{" "}
              of loving, cooking, building companies, and surviving. I write to sort out what truly matters, in the hope that these notes make your{" "}
              <span className="text-[#B85028] dark:text-[#E8895F] underline decoration-[#B85028]/60 dark:decoration-[#E8895F]/60 decoration-[1.5px] underline-offset-4 font-medium">
                life
              </span>
              , your{" "}
              <span className="text-[#B85028] dark:text-[#E8895F] underline decoration-[#B85028]/60 dark:decoration-[#E8895F]/60 decoration-[1.5px] underline-offset-4 font-medium">
                table
              </span>
              , and your{" "}
              <span className="text-[#B85028] dark:text-[#E8895F] underline decoration-[#B85028]/60 dark:decoration-[#E8895F]/60 decoration-[1.5px] underline-offset-4 font-medium">
                work
              </span>{" "}
              a little simpler.
            </p>
          </div>
        </div>
          </div>
        </div>

        {/* 3 Column Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 items-stretch">
          {DESKS.map((item, index) => {
            const isHovered = hoveredIndex === index;
            const Icon = item.icon;

            return (
              <div
                key={item.id}
                id={item.id}
                onMouseEnter={() => setHoveredIndex(index)}
                onMouseLeave={() => setHoveredIndex(null)}
                className={`relative rounded-[2rem] p-8 ${item.cardBg} ${item.border} border shadow-sm dark:shadow-xl transition-[transform,border-color,box-shadow,background-color] duration-300 flex flex-col justify-between overflow-hidden cursor-default ${
                  isHovered ? '-translate-y-2 shadow-lg dark:shadow-2xl scale-[1.01]' : ''
                }`}
              >
                {/* Large Background Watermark Number */}
                <span
                  className={`absolute right-4 top-24 font-serif text-9xl font-black select-none pointer-events-none transition-transform duration-500 ${item.watermarkColor} ${
                    isHovered ? 'scale-110 -translate-x-2' : ''
                  }`}
                >
                  {item.number}
                </span>

                <div className="relative z-10">
                  {/* Top Bar: Icon */}
                  <div className="flex items-center justify-end mb-4">
                    <Icon className={`w-5 h-5 opacity-70 ${item.iconColor}`} />
                  </div>

                  {/* Desk Title */}
                  <h3 className={`font-serif text-2xl sm:text-[26px] font-bold ${item.titleColor} mb-4 leading-snug`}>
                    {item.title}
                  </h3>

                  {/* Summary Narrative */}
                  <p className={`text-[15px] sm:text-base font-light leading-relaxed mb-6 ${item.bodyColor}`}>
                    {item.summary}
                  </p>

                  {/* What to Expect Checklist */}
                  <div className={`pt-5 border-t ${item.ruleColor} space-y-2.5 mb-8`}>
                    {item.expectations.map((exp, i) => (
                      <div key={i} className="flex items-start gap-2.5 text-sm text-[#1E293B] dark:text-white/90 font-normal">
                        <span className={`${item.bulletColor} font-bold shrink-0 mt-0.5`}>•</span>
                        <span className="leading-relaxed">{exp}</span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Card Footer */}
                <div className={`relative z-10 pt-5 border-t ${item.ruleColor} mt-auto flex items-center justify-between`}>
                  <div>
                    <div className="flex items-center gap-1.5 mb-1">
                      <span className={`text-[11px] font-mono font-bold tracking-wider uppercase ${item.kickerColor}`}>
                        {item.kicker}
                      </span>
                      <span className={`w-1.5 h-1.5 rounded-full ${item.dotColor}`} />
                    </div>
                    <span className={`text-[10px] font-mono uppercase tracking-widest ${item.cadenceColor} block`}>
                      {item.cadence}
                    </span>
                  </div>

                  {/* Only this round placeholder with arrow is clickable */}
                  <a
                    href={item.path}
                    className={`w-11 h-11 rounded-full flex items-center justify-center transition-[transform,background-color,color,box-shadow] duration-200 shadow-lg cursor-pointer ${item.arrowBg} hover:scale-110 active:scale-95`}
                    aria-label={`Go to ${item.title}`}
                  >
                    <ArrowRight className="w-5 h-5 stroke-[2.5]" />
                  </a>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
