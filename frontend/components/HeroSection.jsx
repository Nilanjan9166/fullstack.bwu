import { ArrowRight, Dumbbell } from 'lucide-react';
import { useState } from 'react';
import { HERO_IMAGE, KEY_METRICS } from '../data/fitBuddyData';

export function HeroSection({ onJoinClick }) {
  const [imageError, setImageError] = useState(false);

  return (
    <section id="top" className="border-b border-[#E0E3E6]">
      <div className="max-w-[1200px] mx-auto px-5 md:px-8 pt-10 pb-12 md:pt-14 md:pb-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-stretch">
          <div className="lg:col-span-6 flex flex-col justify-between gap-10">
            <div className="pt-2 lg:pt-8">
              <p className="text-sm font-medium text-[#3F5230] mb-4">
                Partner strength & conditioning studio
              </p>

              <h1
                className="font-display font-extrabold text-[#111315] leading-[0.98] tracking-[-0.015em]"
                style={{
                  fontSize: 'clamp(2.75rem, 5.2vw, 4.5rem)',
                  textWrap: 'balance',
                }}
              >
                Train stronger with a partner who shows up.
              </h1>

              <p className="mt-6 text-base md:text-lg text-[#525A62] leading-relaxed max-w-[52ch]">
                Fit Buddy pairs structured strength blocks with a real training schedule, an
                interactive workout logger with rest timers, and daily nutrition targets you can
                actually stick to.
              </p>

              <div className="mt-8 flex flex-wrap items-center gap-4">
                <button
                  type="button"
                  onClick={onJoinClick}
                  className="inline-flex items-center gap-2 px-6 py-3.5 rounded-lg bg-[#C7F233] text-[#111315] font-semibold text-sm md:text-base hover:bg-[#B5E020] transition-colors whitespace-nowrap shrink-0 cursor-pointer min-h-[48px]"
                >
                  Book 14-Day Trial
                  <ArrowRight className="w-4 h-4" />
                </button>
                <a
                  href="#builder"
                  className="inline-flex items-center px-5 py-3.5 rounded-lg border border-[#CFD4D9] bg-white text-[#111315] font-medium text-sm md:text-base hover:border-[#111315] transition-colors whitespace-nowrap shrink-0 min-h-[48px]"
                >
                  Open Workout Builder
                </a>
              </div>
            </div>

            <div className="pt-6 border-t border-[#E0E3E6] flex flex-wrap items-center gap-x-6 gap-y-2 text-sm text-[#525A62]">
              <span>Structured 4–8 week blocks</span>
              <span aria-hidden="true">·</span>
              <span>Small-group partner coaching</span>
              <span aria-hidden="true">·</span>
              <span>No long-term lock-in</span>
            </div>
          </div>

          <div className="lg:col-span-6">
            <div className="relative h-full min-h-[380px] sm:min-h-[460px] lg:min-h-[540px] rounded-xl overflow-hidden bg-[#1D2124]">
              {!imageError ? (
                <img
                  src={HERO_IMAGE.src}
                  alt={HERO_IMAGE.alt}
                  referrerPolicy="no-referrer"
                  onError={() => setImageError(true)}
                  className="w-full h-full object-cover object-top lg:absolute lg:inset-0"
                />
              ) : (
                <div className="w-full h-full flex flex-col items-center justify-center p-10 text-center bg-gradient-to-br from-[#1C211E] via-[#273125] to-[#111315] text-white">
                  <Dumbbell className="w-12 h-12 text-[#C7F233] mb-4" />
                  <p className="font-display text-3xl font-bold">Fit Buddy Training Floor</p>
                  <p className="text-sm text-neutral-300 mt-2 max-w-xs">
                    Partner strength, turf conditioning, and daily mobility blocks.
                  </p>
                </div>
              )}

              <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/80 via-black/35 to-transparent p-6 md:p-7">
                <p className="text-xs font-medium text-[#C7F233]">
                  Morning Rack Block · 06:30
                </p>
                <p className="mt-1 text-base md:text-lg font-medium text-white">
                  Matched by pace and experience so every heavy set has a dependable spotter.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="border-t border-[#E0E3E6] bg-white">
        <div className="max-w-[1200px] mx-auto px-5 md:px-8 grid grid-cols-2 lg:grid-cols-4 divide-y lg:divide-y-0 lg:divide-x divide-[#E0E3E6]">
          {KEY_METRICS.map((metric) => (
            <div key={metric.label} className="py-6 lg:py-7 lg:px-6 first:lg:pl-0 last:lg:pr-0">
              <p className="font-display text-3xl md:text-4xl font-bold text-[#111315] tabular-nums leading-none">
                {metric.value}
              </p>
              <p className="mt-2 text-sm font-medium text-[#111315]">{metric.label}</p>
              <p className="mt-0.5 text-xs text-[#525A62]">{metric.detail}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
