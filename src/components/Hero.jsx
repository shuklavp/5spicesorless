import React from 'react';
import Img from './Img.jsx';

export default function Hero() {
  return (
    <section className="relative overflow-hidden pt-28 pb-16 sm:pt-36 sm:pb-20 lg:pt-40 lg:pb-24 border-b border-sand-200 dark:border-ink-800">
      <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-14 items-center">
          
          {/* Left Column: Left-aligned Content */}
          <div className="lg:col-span-7 flex flex-col items-start text-left z-10">
            <h1 className="font-serif text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight text-ink-900 dark:text-[#FAF8F5] leading-[1.14]">
              The quiet art of <span className="text-[#DE2573]">keeping things simple.</span>
            </h1>

            <p className="mt-6 text-lg sm:text-xl text-ink-800 dark:text-slate-200 font-serif leading-relaxed max-w-xl">
              Most things in life, work and cooking do not fail for lack of effort. They fail because clutter builds up. Take out what does not matter, and the rest gets easier.
            </p>

            <div className="mt-8 sm:mt-10 flex flex-wrap gap-4 items-center">
              <a
                href="#desks"
                className="inline-flex items-center gap-2 px-6 py-3.5 rounded-full bg-[#DE2573] hover:bg-[#c41e63] text-white font-mono text-xs tracking-wider uppercase font-semibold shadow-sm transition-[transform,background-color,border-color,color,box-shadow] duration-200"
              >
                <span>Read Selected Essays</span>
                <span className="text-sm">↗</span>
              </a>

              <a
                href="/advisory/"
                className="inline-flex items-center gap-2 px-6 py-3.5 rounded-full border border-ink-900 dark:border-ink-200 text-ink-900 dark:text-white hover:bg-ink-50 dark:hover:bg-ink-800 font-mono text-xs tracking-wider uppercase font-semibold transition-[transform,background-color,border-color,color,box-shadow] duration-200"
              >
                <span>Advisory for Founders</span>
                <span className="text-sm">↗</span>
              </a>
            </div>
          </div>

          {/* Right Column: Rooftop House Sketch Artwork */}
          <div className="lg:col-span-5 flex justify-center lg:justify-end">
            <div className="w-full max-w-[440px] aspect-square flex items-center justify-center">
              <Img priority sizes="(min-width: 1024px) 440px, 90vw"
                src="/sketches/house-sketch.png"
                alt=""
                className="w-full h-full object-contain select-none dark:hidden transition-opacity duration-300"
              />
              <Img priority sizes="(min-width: 1024px) 440px, 90vw"
                src="/sketches/house-sketch-dark.png"
                alt=""
                className="w-full h-full object-contain select-none hidden dark:block transition-opacity duration-300"
              />
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
