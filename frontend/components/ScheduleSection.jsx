import { Check, MapPin } from 'lucide-react';
import { useState } from 'react';
import { STUDIO_SCHEDULE } from '../data/fitBuddyData';
import { FitBuddyLogo } from './FitBuddyLogo';

const DAYS = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];

export function ScheduleSection({ bookedSessionIds, onToggleBookSession }) {
  const [activeDay, setActiveDay] = useState('Mon');
  const sessions = STUDIO_SCHEDULE.filter((s) => s.day === activeDay);

  return (
    <section id="schedule" className="bg-[#111315] text-white py-16 md:py-24">
      <div className="max-w-[1200px] mx-auto px-5 md:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          <div className="lg:col-span-4">
            <FitBuddyLogo variant="light" size="md" />
            <h2
              className="mt-6 font-display text-4xl md:text-5xl font-bold leading-[1.02] tracking-[0.005em]"
              style={{ textWrap: 'balance' }}
            >
              Show up for the time slot, stay for the crew
            </h2>
            <p className="mt-4 text-[15px] text-neutral-300 leading-relaxed">
              Every session caps at 12–24 members so your coach knows your working weights and pairs
              you with a partner of similar pace. Book a spot below to hold your rack.
            </p>

            <div className="mt-8 pt-6 border-t border-white/15 space-y-3 text-sm text-neutral-300">
              <p className="flex items-center justify-between tabular-nums">
                <span>Your booked sessions</span>
                <span className="font-mono font-semibold text-[#C7F233]">
                  {bookedSessionIds.length}
                </span>
              </p>
              <p className="text-xs text-neutral-400">
                Free cancellation up to 2 hours before class start time.
              </p>
            </div>
          </div>

          <div className="lg:col-span-8">
            <div
              className="flex flex-wrap items-center gap-1 p-1 bg-white/10 rounded-lg mb-6"
              role="tablist"
              aria-label="Select schedule day"
            >
              {DAYS.map((day) => {
                const active = activeDay === day;
                return (
                  <button
                    key={day}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    onClick={() => setActiveDay(day)}
                    className={`flex-1 min-w-[56px] px-3 py-2.5 text-sm font-medium rounded-md transition-colors whitespace-nowrap cursor-pointer min-h-[40px] ${
                      active
                        ? 'bg-[#C7F233] text-[#111315] font-semibold'
                        : 'text-neutral-300 hover:text-white'
                    }`}
                  >
                    {day}
                  </button>
                );
              })}
            </div>

            <div className="divide-y divide-white/12 border-y border-white/12">
              {sessions.map((session) => {
                const isBooked = bookedSessionIds.includes(session.id);
                const spotsRemaining = session.spotsTotal - session.spotsTaken - (isBooked ? 1 : 0);

                return (
                  <div
                    key={session.id}
                    className="py-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4"
                  >
                    <div className="flex items-start gap-6">
                      <div className="w-16 shrink-0">
                        <p className="font-mono text-base font-semibold text-white tabular-nums">
                          {session.time}
                        </p>
                        <p className="text-xs text-neutral-400 tabular-nums">
                          {session.durationMin} min
                        </p>
                      </div>

                      <div>
                        <p className="font-display text-2xl font-bold text-white leading-tight">
                          {session.title}
                        </p>
                        <p className="mt-1 text-sm text-neutral-300 flex flex-wrap items-center gap-x-2 gap-y-0.5">
                          <span>{session.coach}</span>
                          <span aria-hidden="true">·</span>
                          <span>{session.category}</span>
                          <span aria-hidden="true">·</span>
                          <span className="inline-flex items-center gap-1 text-neutral-400">
                            <MapPin className="w-3.5 h-3.5" />
                            {session.room}
                          </span>
                        </p>
                      </div>
                    </div>

                    <div className="flex items-center justify-between sm:justify-end gap-5 pl-22 sm:pl-0 shrink-0">
                      <span className="text-xs font-mono tabular-nums text-neutral-300 whitespace-nowrap">
                        {spotsRemaining} spots left
                      </span>
                      <button
                        type="button"
                        onClick={() => onToggleBookSession(session.id)}
                        className={`inline-flex items-center justify-center gap-1.5 px-4 py-2.5 rounded-lg text-sm font-semibold transition-colors whitespace-nowrap cursor-pointer min-h-[40px] min-w-[116px] ${
                          isBooked
                            ? 'bg-[#C7F233] text-[#111315] hover:bg-[#B5E020]'
                            : 'bg-white/10 text-white border border-white/20 hover:bg-white hover:text-[#111315]'
                        }`}
                      >
                        {isBooked ? (
                          <>
                            <Check className="w-4 h-4" />
                            Booked
                          </>
                        ) : (
                          'Book Spot'
                        )}
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
