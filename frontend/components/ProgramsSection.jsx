import { ArrowUpRight, Check, Clock, Dumbbell, Plus, X } from 'lucide-react';
import { useState } from 'react';
import { TRAINING_PROGRAMS } from '../data/fitBuddyData';

const CATEGORIES = ['All', 'Strength', 'Conditioning', 'Mobility', 'Partner'];

function ProgramImage({ src, alt, title, className }) {
  const [failed, setFailed] = useState(false);

  if (failed) {
    return (
      <div
        className={`${className} flex flex-col items-center justify-center bg-gradient-to-br from-[#232825] to-[#111315] text-white p-6 text-center`}
      >
        <Dumbbell className="w-8 h-8 text-[#C7F233] mb-2" />
        <span className="font-display text-xl font-bold">{title}</span>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      referrerPolicy="no-referrer"
      onError={() => setFailed(true)}
      className={className}
    />
  );
}

export function ProgramsSection({
  savedProgramIds,
  onToggleSaveProgram,
  onLoadProgramToBuilder,
}) {
  const [activeCategory, setActiveCategory] = useState('All');
  const [selectedProgram, setSelectedProgram] = useState(null);

  const filtered =
    activeCategory === 'All'
      ? TRAINING_PROGRAMS
      : TRAINING_PROGRAMS.filter((p) => p.category === activeCategory);

  return (
    <section id="programs" className="py-16 md:py-24 border-b border-[#E0E3E6]">
      <div className="max-w-[1200px] mx-auto px-5 md:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
          <div>
            <p className="text-sm font-medium text-[#3F5230] mb-2">01. Training Programs</p>
            <h2
              className="font-display text-4xl md:text-5xl font-bold text-[#111315] leading-[1.02]"
              style={{ textWrap: 'balance' }}
            >
              Structured blocks built for two
            </h2>
          </div>

          <div
            className="inline-flex flex-wrap items-center gap-1 p-1 bg-[#E9ECEE] rounded-lg self-start md:self-auto"
            role="tablist"
            aria-label="Filter training programs"
          >
            {CATEGORIES.map((category) => {
              const active = activeCategory === category;
              return (
                <button
                  key={category}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setActiveCategory(category)}
                  className={`px-3.5 py-2 text-xs md:text-sm font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer min-h-[36px] ${
                    active
                      ? 'bg-[#111315] text-white'
                      : 'text-[#525A62] hover:text-[#111315]'
                  }`}
                >
                  {category}
                </button>
              );
            })}
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filtered.map((program, idx) => {
            const isMarquee = activeCategory === 'All' && idx === 0;
            const isSaved = savedProgramIds.includes(program.id);

            return (
              <article
                key={program.id}
                className={`group flex flex-col bg-white border border-[#E0E3E6] rounded-xl overflow-hidden transition-colors hover:border-[#111315] ${
                  isMarquee ? 'md:col-span-2 lg:col-span-2' : ''
                }`}
              >
                <button
                  type="button"
                  onClick={() => setSelectedProgram(program)}
                  className="text-left flex flex-col h-full cursor-pointer"
                >
                  <div
                    className={`relative overflow-hidden bg-[#1D2124] ${
                      isMarquee ? 'aspect-[16/9]' : 'aspect-[4/3]'
                    }`}
                  >
                    <ProgramImage
                      src={program.image}
                      alt={program.imageAlt}
                      title={program.title}
                      className="w-full h-full object-cover object-center transition-transform duration-300 group-hover:scale-[1.03]"
                    />
                  </div>

                  <div className="p-6 flex flex-col flex-1 justify-between">
                    <div>
                      <div className="flex flex-wrap items-center gap-2 text-xs font-medium text-[#525A62] tabular-nums">
                        <span>{program.index}.</span>
                        <span>{program.category}</span>
                        <span aria-hidden="true">·</span>
                        <span>{program.weeks} weeks</span>
                        <span aria-hidden="true">·</span>
                        <span>{program.daysPerWeek} days/wk</span>
                        <span aria-hidden="true">·</span>
                        <span>{program.level}</span>
                      </div>

                      <h3 className="mt-2.5 font-display text-2xl md:text-3xl font-bold text-[#111315] leading-tight">
                        {program.title}
                      </h3>

                      <p className="mt-2.5 text-sm md:text-[15px] text-[#525A62] leading-relaxed max-w-[60ch]">
                        {program.summary}
                      </p>
                    </div>

                    <div className="mt-6 pt-4 border-t border-[#ECEFF1] flex items-center justify-between gap-4">
                      <span className="text-xs font-medium text-[#525A62] inline-flex items-center gap-1.5 tabular-nums">
                        <Clock className="w-3.5 h-3.5" />
                        {program.sessionMinutes} min avg
                        {isSaved && (
                          <>
                            <span aria-hidden="true">·</span>
                            <span className="text-[#3F5230] font-semibold">Saved</span>
                          </>
                        )}
                      </span>

                      <span className="inline-flex items-center gap-1 text-sm font-semibold text-[#111315] whitespace-nowrap">
                        View split
                        <ArrowUpRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                      </span>
                    </div>
                  </div>
                </button>
              </article>
            );
          })}
        </div>
      </div>

      {selectedProgram && (
        <div
          className="fixed inset-0 z-50 flex justify-end bg-black/45"
          role="dialog"
          aria-modal="true"
          aria-labelledby="program-drawer-title"
          onClick={() => setSelectedProgram(null)}
        >
          <div
            className="w-full max-w-xl bg-white h-full overflow-y-auto flex flex-col justify-between shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div>
              <div className="sticky top-0 z-10 flex items-center justify-between px-6 py-4 bg-white border-b border-[#E0E3E6]">
                <span className="text-xs font-medium text-[#525A62]">
                  {selectedProgram.index}. {selectedProgram.category} · {selectedProgram.weeks} Weeks
                </span>
                <button
                  type="button"
                  onClick={() => setSelectedProgram(null)}
                  className="inline-flex items-center justify-center w-9 h-9 rounded-lg border border-[#E0E3E6] text-[#111315] hover:bg-[#F6F7F5] cursor-pointer"
                  aria-label="Close program details"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              <div className="aspect-[16/9] bg-[#1D2124] overflow-hidden">
                <ProgramImage
                  src={selectedProgram.image}
                  alt={selectedProgram.imageAlt}
                  title={selectedProgram.title}
                  className="w-full h-full object-cover"
                />
              </div>

              <div className="p-6 md:p-8">
                <h3
                  id="program-drawer-title"
                  className="font-display text-3xl md:text-4xl font-bold text-[#111315] leading-tight"
                >
                  {selectedProgram.title}
                </h3>
                <p className="mt-2 text-sm text-[#525A62]">
                  Lead coach: <span className="font-medium text-[#111315]">{selectedProgram.coach}</span>
                  <span aria-hidden="true"> · </span>
                  {selectedProgram.level}
                </p>
                <p className="mt-4 text-[15px] text-[#525A62] leading-relaxed">
                  {selectedProgram.description}
                </p>

                <div className="mt-6 pt-6 border-t border-[#E0E3E6]">
                  <h4 className="text-sm font-semibold text-[#111315] mb-3">Equipment Needed</h4>
                  <p className="text-sm text-[#525A62]">
                    {selectedProgram.equipment.join(' · ')}
                  </p>
                </div>

                <div className="mt-6 pt-6 border-t border-[#E0E3E6]">
                  <h4 className="text-sm font-semibold text-[#111315] mb-4">Weekly Training Split</h4>
                  <div className="divide-y divide-[#E0E3E6] border border-[#E0E3E6] rounded-lg">
                    {selectedProgram.split.map((day) => (
                      <div key={day.day} className="p-4">
                        <div className="flex items-center justify-between gap-4">
                          <p className="text-sm font-semibold text-[#111315]">
                            {day.day} — {day.focus}
                          </p>
                          <span className="text-xs font-mono tabular-nums text-[#525A62]">
                            {day.durationMin} min
                          </span>
                        </div>
                        <p className="mt-2 text-xs text-[#525A62] leading-relaxed">
                          {day.exercises.join(' · ')}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            <div className="sticky bottom-0 p-6 bg-white border-t border-[#E0E3E6] flex flex-col sm:flex-row gap-3">
              <button
                type="button"
                onClick={() => onToggleSaveProgram(selectedProgram.id)}
                className={`flex-1 inline-flex items-center justify-center gap-2 py-3 px-4 rounded-lg text-sm font-semibold border transition-colors cursor-pointer min-h-[44px] ${
                  savedProgramIds.includes(selectedProgram.id)
                    ? 'bg-[#3F5230] border-[#3F5230] text-white'
                    : 'bg-white border-[#111315] text-[#111315] hover:bg-[#F6F7F5]'
                }`}
              >
                {savedProgramIds.includes(selectedProgram.id) ? (
                  <>
                    <Check className="w-4 h-4" />
                    Saved to My Plan
                  </>
                ) : (
                  <>
                    <Plus className="w-4 h-4" />
                    Save to My Plan
                  </>
                )}
              </button>
              <button
                type="button"
                onClick={() => {
                  onLoadProgramToBuilder(selectedProgram);
                  setSelectedProgram(null);
                  document.getElementById('builder')?.scrollIntoView({ behavior: 'smooth' });
                }}
                className="flex-1 inline-flex items-center justify-center py-3 px-4 rounded-lg bg-[#C7F233] text-[#111315] text-sm font-semibold hover:bg-[#B5E020] transition-colors cursor-pointer min-h-[44px]"
              >
                Load into Builder
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
