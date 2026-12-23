import React, { useEffect } from 'react';
import { ArrowLeft, Clock } from 'lucide-react';
import Img from './Img.jsx';

export default function FictionPage({ onNavigate, isDark }) {
  useEffect(() => {
    window.scrollTo({ top: 0, left: 0, behavior: 'instant' });
  }, []);

  return (
    <div className="min-h-screen bg-[#FAF8F5] dark:bg-canvas-dark text-[#1A1A1A] dark:text-white transition-colors duration-300 font-serif pt-32 pb-24 px-6 md:px-12 selection:bg-[#BC5259]/20 selection:text-[#111111] dark:text-white">
      <div className="max-w-6xl mx-auto">
        
        {/* Back Navigation */}
        <div className="mb-8 animate-fadeIn">
          <a
            href="/stories/"
            className="inline-flex items-center gap-2 text-xs font-mono font-bold uppercase tracking-wider text-[#736B63] dark:text-ink-300 hover:text-[#111111] dark:text-white dark:hover:text-white transition-colors cursor-pointer group"
          >
            <ArrowLeft className="w-4 h-4 transition-transform group-hover:-translate-x-1" />
            <span>BACK TO ALL STORIES</span>
          </a>
        </div>

        {/* HERO BANNER: Warm off-white canvas in light mode, dark card with silver-slate engraving in dark mode */}
        <div className="relative rounded-3xl bg-[#F7F4F0] dark:bg-canvas-darkCard border border-[#E3DEC3] dark:border-canvas-darkBorder shadow-lg overflow-hidden min-h-[380px] md:min-h-[440px] flex items-center mb-16 animate-fadeIn transition-colors duration-300">
          <div className="absolute inset-0 pointer-events-none flex justify-end overflow-hidden">
            <Img eager sizes="1400px"
              src="/illustrations/fiction-scooter-bridge.png"
              alt="Young girl and boy riding a scooter over a bridge"
              className="h-full w-auto max-w-none object-contain object-right-bottom opacity-95 lg:opacity-100 dark:hidden"
            />
            <Img eager sizes="1400px"
              src="/illustrations/fiction-scooter-bridge-dark.png"
              alt="Young girl and boy riding a scooter over a bridge"
              className="h-full w-auto max-w-none object-contain object-right-bottom opacity-90 lg:opacity-95 hidden dark:block"
            />
            {/* Soft vignette to ensure crisp text readability */}
            <div className="absolute inset-0 bg-gradient-to-r from-[#F7F4F0] via-[#F7F4F0]/80 via-40% to-transparent dark:from-[#0F1829] dark:via-[#0F1829]/80 dark:to-transparent" />
            <div className="absolute inset-0 bg-gradient-to-t from-[#F7F4F0]/25 via-transparent to-[#F7F4F0]/10 dark:from-[#0F1829]/30 dark:via-transparent dark:to-[#0F1829]/10" />
          </div>

          <div className="relative z-20 max-w-xl p-8 sm:p-12 md:p-16 space-y-4">
            <h1 className="font-serif text-5xl md:text-6xl font-bold text-[#1A1A1A] dark:text-white tracking-tight leading-[1.05]">
              Fiction.
            </h1>
            
            <p className="font-serif text-base sm:text-lg text-[#33302B] dark:text-ink-300 dark:text-ink-300 leading-relaxed pt-2">
              Imaginative landscapes, chance encounters, and quiet narratives told in unhurried prose. Here we step away from boardrooms and recipes to explore subtle friction, memory, and human connection.
            </p>
          </div>
        </div>

        {/* FEATURED STORY TEASER */}
        <div className="max-w-3xl mx-auto space-y-10">
          
          <div className="border-b border-[#EAE5DF] dark:border-canvas-darkBorder pb-4 flex items-center justify-end">
            <span className="font-mono text-xs text-[#736B63] dark:text-ink-400 flex items-center gap-1.5">
              <Clock className="w-3.5 h-3.5" /> 2 min read
            </span>
          </div>

          <article className="space-y-6">
            <h2 className="font-serif text-3xl sm:text-4xl font-bold text-[#111111] dark:text-white leading-tight">
              Complete Silence Across the Bridge
            </h2>

            <div className="font-serif italic text-lg text-[#55524E] dark:text-ink-300 border-l-2 border-[#BC5259] pl-4 py-1">
              On an impulsive question, kilometres of quiet pavement, and how two strangers found their rhythm.
            </div>

            <div className="font-serif text-lg text-[#2B2927] leading-relaxed space-y-5 pt-3">
              <p>
                He was twenty-one, and she was perhaps eighteen. They had met for the very first time that afternoon.
              </p>
              <p>
                Halfway across the bridge, with the steady hum of the engine beneath them and the river breeze in their faces, he turned and asked quietly: <em>&ldquo;Mujhse shaadi karogi?&rdquo;</em>
              </p>
              <p>
                What followed was complete, unbroken silence for the rest of the ride. Not a single word was spoken as the road unspooled behind them.
              </p>
              <p>
                Months later, when the quiet had long dissolved into familiarity, she finally looked at him and laughed: <em>&ldquo;Koi aise poochta hai kya?&rdquo;</em>
              </p>
              <p>
                And just like that, without grand gestures or rehearsed speeches, they fell in love.
              </p>
            </div>

            {/* Coming Soon Notice */}
            <div className="pt-8 border-t border-[#EAE5DF]">
              <span className="font-mono text-xs font-bold uppercase tracking-widest text-[#B85028] bg-[#F7F4F0] px-4 py-2 rounded-full border border-[#E3DEC3]">
                COMING SOON
              </span>
            </div>
          </article>

        </div>
        {/* Authentic Typewriter Callout Banner */}
        <div className="mt-20 p-8 sm:p-14 rounded-3xl bg-[#151022] border border-[#2B1F42] shadow-2xl overflow-hidden relative text-white flex flex-col md:flex-row items-center justify-between gap-8">
          <div className="relative z-10 max-w-xl space-y-4">
            <div className="flex items-center gap-2 text-xs font-mono tracking-widest font-bold text-purple-400 uppercase">
              <span className="w-2 h-2 rounded-full bg-purple-500" />
              <span>ON THE STORIES &amp; LETTERS ARCHIVE</span>
            </div>
            <blockquote className="font-serif not-italic text-2xl sm:text-3xl font-bold leading-snug text-white">
              &quot;We write not to impress strangers, but to document hard-won lessons while we still have memory. The truest words are always those written after the applause has died down.&quot;
            </blockquote>
            <p className="text-[15px] sm:text-base text-purple-200/80 font-light leading-relaxed">
              Field notes from thirty years of enterprise, survival, culinary physics, and roadside observations.
            </p>
          </div>
          <div className="w-56 sm:w-72 shrink-0 flex items-center justify-center">
            <Img sizes="(min-width: 640px) 288px, 224px" 
              src="/footer/footer-typewriter.png" 
              alt="" 
              className="w-full h-auto object-contain"
              onError={(e) => { e.currentTarget.src = "/footer/footer-typewriter.jpg"; }}
            />
          </div>
        </div>
      </div>
    </div>
  );
}