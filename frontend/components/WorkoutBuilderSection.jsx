import { Check, Pause, Play, Plus, RotateCcw, Trash2 } from 'lucide-react';
import { useEffect, useState } from 'react';
import { EXERCISE_LIBRARY } from '../data/fitBuddyData';

const TIMER_PRESETS = [45, 60, 90, 120];

function formatSeconds(sec) {
  const m = Math.floor(sec / 60);
  const s = sec % 60;
  return `${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`;
}

export function WorkoutBuilderSection({
  sessionTitle,
  onSessionTitleChange,
  exercises,
  onExercisesChange,
  workoutLogs,
  onSaveWorkout,
  onDeleteLog,
}) {
  const [selectedLibraryGroup, setSelectedLibraryGroup] = useState('All');
  const [savedNotice, setSavedNotice] = useState(null);

  const [presetSeconds, setPresetSeconds] = useState(90);
  const [secondsLeft, setSecondsLeft] = useState(90);
  const [timerRunning, setTimerRunning] = useState(false);

  useEffect(() => {
    if (!timerRunning) return;
    const id = window.setInterval(() => {
      setSecondsLeft((prev) => {
        if (prev <= 1) {
          setTimerRunning(false);
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
    return () => window.clearInterval(id);
  }, [timerRunning]);

  const groups = ['All', 'Lower Body', 'Upper Push', 'Upper Pull', 'Conditioning', 'Core & Mobility'];
  const libraryItems =
    selectedLibraryGroup === 'All'
      ? EXERCISE_LIBRARY
      : EXERCISE_LIBRARY.filter((e) => e.group === selectedLibraryGroup);

  const addExercise = (item) => {
    const newEntry = {
      uid: `${item.id}-${Date.now()}`,
      name: item.name,
      group: item.group,
      sets: item.defaultSets,
      reps: item.defaultReps,
      weightKg: item.defaultWeightKg,
      completedSets: 0,
    };
    onExercisesChange([...exercises, newEntry]);
  };

  const updateEntry = (uid, patch) => {
    onExercisesChange(
      exercises.map((entry) => (entry.uid === uid ? { ...entry, ...patch } : entry))
    );
  };

  const removeEntry = (uid) => {
    onExercisesChange(exercises.filter((entry) => entry.uid !== uid));
  };

  const totalSets = exercises.reduce((sum, e) => sum + e.sets, 0);
  const completedSets = exercises.reduce((sum, e) => sum + Math.min(e.completedSets, e.sets), 0);
  const totalVolumeKg = exercises.reduce((sum, e) => {
    const parsedReps = parseInt(e.reps, 10);
    const reps = Number.isFinite(parsedReps) && parsedReps > 0 ? parsedReps : 1;
    return sum + Math.min(e.completedSets, e.sets) * reps * Math.max(0, e.weightKg);
  }, 0);

  const handleSave = () => {
    if (exercises.length === 0) return;
    const now = new Date();
    const dateLabel = now.toLocaleDateString('en-US', {
      month: 'short',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
    });
    const log = {
      id: `log-${Date.now()}`,
      title: sessionTitle.trim() || 'Fit Buddy Session',
      dateLabel,
      exercisesCount: exercises.length,
      completedSets,
      totalVolumeKg: Math.round(totalVolumeKg),
    };
    onSaveWorkout(log);
    setSavedNotice(`Saved "${log.title}" to your workout log.`);
    window.setTimeout(() => setSavedNotice(null), 3500);
  };

  const handlePresetSelect = (sec) => {
    setTimerRunning(false);
    setPresetSeconds(sec);
    setSecondsLeft(sec);
  };

  return (
    <section id="builder" className="py-16 md:py-24 border-b border-[#E0E3E6]">
      <div className="max-w-[1200px] mx-auto px-5 md:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
          <div>
            <p className="text-sm font-medium text-[#3F5230] mb-2">02. Workout Builder & Timer</p>
            <h2
              className="font-display text-4xl md:text-5xl font-bold text-[#111315] leading-[1.02]"
              style={{ textWrap: 'balance' }}
            >
              Build today’s session and log every set
            </h2>
          </div>

          <p className="text-sm text-[#525A62] max-w-[38ch]">
            Add movements from the library, adjust loads for you and your partner, run the rest
            clock, and save finished sessions locally.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          <div className="lg:col-span-8 bg-white border border-[#E0E3E6] rounded-xl p-6 md:p-7">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 border-b border-[#E0E3E6]">
              <div className="flex-1">
                <label htmlFor="session-title-input" className="block text-xs font-medium text-[#525A62] mb-1">
                  Session title
                </label>
                <input
                  id="session-title-input"
                  type="text"
                  value={sessionTitle}
                  onChange={(e) => onSessionTitleChange(e.target.value)}
                  placeholder="Morning Strength Block"
                  className="w-full font-display text-2xl md:text-3xl font-bold text-[#111315] bg-transparent border-b border-transparent focus:border-[#111315] focus:outline-none py-0.5"
                />
              </div>

              <div className="flex items-center gap-6 shrink-0">
                <div>
                  <p className="text-xs text-[#525A62]">Sets done</p>
                  <p className="font-mono text-xl font-semibold text-[#111315] tabular-nums">
                    {completedSets}/{totalSets}
                  </p>
                </div>
                <div>
                  <p className="text-xs text-[#525A62]">Volume</p>
                  <p className="font-mono text-xl font-semibold text-[#111315] tabular-nums">
                    {totalVolumeKg.toLocaleString()} kg
                  </p>
                </div>
              </div>
            </div>

            {exercises.length === 0 ? (
              <div className="py-12 text-center">
                <p className="text-base font-medium text-[#111315]">Your session sheet is empty</p>
                <p className="mt-1 text-sm text-[#525A62]">
                  Pick movements from the library on the right or load a program split.
                </p>
              </div>
            ) : (
              <div className="overflow-x-auto">
                <table className="w-full text-left border-collapse mt-2">
                  <thead>
                    <tr className="border-b border-[#E0E3E6] text-xs font-medium text-[#525A62]">
                      <th className="py-3 pr-3 font-medium">Exercise</th>
                      <th className="py-3 px-2 font-medium w-20">Sets</th>
                      <th className="py-3 px-2 font-medium w-20">Reps</th>
                      <th className="py-3 px-2 font-medium w-24">Load (kg)</th>
                      <th className="py-3 px-2 font-medium w-28">Completed</th>
                      <th className="py-3 pl-2 font-medium w-10 text-right">
                        <span className="sr-only">Remove</span>
                      </th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[#ECEFF1]">
                    {exercises.map((entry) => {
                      const allDone = entry.completedSets >= entry.sets && entry.sets > 0;
                      return (
                        <tr key={entry.uid} className="align-middle">
                          <td className="py-3.5 pr-3">
                            <p className="text-sm font-semibold text-[#111315]">{entry.name}</p>
                            <p className="text-xs text-[#525A62]">{entry.group}</p>
                          </td>
                          <td className="py-3.5 px-2">
                            <input
                              type="number"
                              min={1}
                              max={20}
                              aria-label={`${entry.name} sets`}
                              value={entry.sets}
                              onChange={(e) => {
                                const next = Math.max(1, Math.min(20, Number(e.target.value) || 1));
                                updateEntry(entry.uid, {
                                  sets: next,
                                  completedSets: Math.min(entry.completedSets, next),
                                });
                              }}
                              className="w-16 px-2.5 py-1.5 text-sm font-mono tabular-nums border border-[#D6DBE0] rounded-md bg-[#F9FAFA] text-[#111315]"
                            />
                          </td>
                          <td className="py-3.5 px-2">
                            <input
                              type="text"
                              aria-label={`${entry.name} reps`}
                              value={entry.reps}
                              onChange={(e) => updateEntry(entry.uid, { reps: e.target.value })}
                              className="w-16 px-2.5 py-1.5 text-sm font-mono tabular-nums border border-[#D6DBE0] rounded-md bg-[#F9FAFA] text-[#111315]"
                            />
                          </td>
                          <td className="py-3.5 px-2">
                            <input
                              type="number"
                              min={0}
                              max={500}
                              step={2.5}
                              aria-label={`${entry.name} weight in kilograms`}
                              value={entry.weightKg}
                              onChange={(e) =>
                                updateEntry(entry.uid, {
                                  weightKg: Math.max(0, Number(e.target.value) || 0),
                                })
                              }
                              className="w-20 px-2.5 py-1.5 text-sm font-mono tabular-nums border border-[#D6DBE0] rounded-md bg-[#F9FAFA] text-[#111315]"
                            />
                          </td>
                          <td className="py-3.5 px-2">
                            <div className="inline-flex items-center gap-1.5">
                              <button
                                type="button"
                                onClick={() =>
                                  updateEntry(entry.uid, {
                                    completedSets: Math.min(entry.sets, entry.completedSets + 1),
                                  })
                                }
                                className={`px-3 py-1.5 rounded-md text-xs font-mono font-semibold tabular-nums transition-colors cursor-pointer whitespace-nowrap min-h-[34px] ${
                                  allDone
                                    ? 'bg-[#3F5230] text-white'
                                    : 'bg-[#E9ECEE] text-[#111315] hover:bg-[#C7F233]'
                                }`}
                                title="Click to log a completed set"
                              >
                                {allDone ? (
                                  <span className="inline-flex items-center gap-1">
                                    <Check className="w-3.5 h-3.5" />
                                    {entry.completedSets}/{entry.sets}
                                  </span>
                                ) : (
                                  `+ Set (${entry.completedSets}/${entry.sets})`
                                )}
                              </button>
                            </div>
                          </td>
                          <td className="py-3.5 pl-2 text-right">
                            <button
                              type="button"
                              onClick={() => removeEntry(entry.uid)}
                              className="inline-flex items-center justify-center w-9 h-9 rounded-md text-[#525A62] hover:text-red-700 hover:bg-red-50 transition-colors cursor-pointer"
                              aria-label={`Remove ${entry.name}`}
                            >
                              <Trash2 className="w-4 h-4" />
                            </button>
                          </td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>
            )}

            <div className="mt-6 pt-5 border-t border-[#E0E3E6] flex flex-wrap items-center justify-between gap-4">
              <div className="flex flex-wrap items-center gap-3">
                <button
                  type="button"
                  onClick={handleSave}
                  disabled={exercises.length === 0}
                  className="px-5 py-2.5 rounded-lg bg-[#111315] text-white text-sm font-semibold hover:bg-[#23272B] disabled:opacity-40 disabled:cursor-not-allowed transition-colors cursor-pointer min-h-[42px]"
                >
                  Save Session to Log
                </button>
                <button
                  type="button"
                  onClick={() =>
                    onExercisesChange(exercises.map((e) => ({ ...e, completedSets: 0 })))
                  }
                  disabled={completedSets === 0}
                  className="px-4 py-2.5 rounded-lg border border-[#D6DBE0] text-[#111315] text-sm font-medium hover:border-[#111315] disabled:opacity-40 disabled:cursor-not-allowed transition-colors cursor-pointer min-h-[42px]"
                >
                  Reset Progress
                </button>
              </div>

              {savedNotice && (
                <p className="text-sm font-medium text-[#3F5230]">{savedNotice}</p>
              )}
            </div>

            {workoutLogs.length > 0 && (
              <div className="mt-8 pt-6 border-t border-[#E0E3E6]">
                <h3 className="text-sm font-semibold text-[#111315] mb-3">
                  Saved Workout Log ({workoutLogs.length})
                </h3>
                <div className="divide-y divide-[#ECEFF1]">
                  {workoutLogs.slice(0, 5).map((log) => (
                    <div
                      key={log.id}
                      className="py-3 flex items-center justify-between gap-4 text-sm"
                    >
                      <div>
                        <p className="font-semibold text-[#111315]">{log.title}</p>
                        <p className="text-xs text-[#525A62] tabular-nums">
                          {log.dateLabel} · {log.exercisesCount} exercises · {log.completedSets} sets ·{' '}
                          {log.totalVolumeKg.toLocaleString()} kg
                        </p>
                      </div>
                      <button
                        type="button"
                        onClick={() => onDeleteLog(log.id)}
                        className="text-xs text-[#525A62] hover:text-red-700 px-2 py-1 cursor-pointer"
                        aria-label={`Delete log ${log.title}`}
                      >
                        Delete
                      </button>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>

          <div className="lg:col-span-4 space-y-6">
            <div className="bg-[#111315] text-white rounded-xl p-6">
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-sm font-semibold text-white">Rest Timer</h3>
                <span className="text-xs text-neutral-400">
                  {timerRunning ? 'Counting down' : secondsLeft === 0 ? 'Time is up' : 'Ready'}
                </span>
              </div>

              <p
                className={`font-mono text-5xl font-semibold tabular-nums tracking-tight ${
                  secondsLeft === 0 ? 'text-[#C7F233]' : 'text-white'
                }`}
              >
                {formatSeconds(secondsLeft)}
              </p>

              <div className="mt-4 grid grid-cols-4 gap-1.5">
                {TIMER_PRESETS.map((sec) => (
                  <button
                    key={sec}
                    type="button"
                    onClick={() => handlePresetSelect(sec)}
                    className={`py-2 rounded-md text-xs font-mono font-medium tabular-nums transition-colors cursor-pointer ${
                      presetSeconds === sec
                        ? 'bg-[#C7F233] text-[#111315] font-semibold'
                        : 'bg-white/10 text-neutral-300 hover:bg-white/20'
                    }`}
                  >
                    {sec}s
                  </button>
                ))}
              </div>

              <div className="mt-5 flex items-center gap-2.5">
                <button
                  type="button"
                  onClick={() => {
                    if (secondsLeft === 0) setSecondsLeft(presetSeconds);
                    setTimerRunning((prev) => !prev);
                  }}
                  className="flex-1 inline-flex items-center justify-center gap-2 py-2.5 px-4 rounded-lg bg-[#C7F233] text-[#111315] text-sm font-semibold hover:bg-[#B5E020] transition-colors cursor-pointer min-h-[42px]"
                >
                  {timerRunning ? (
                    <>
                      <Pause className="w-4 h-4" />
                      Pause
                    </>
                  ) : (
                    <>
                      <Play className="w-4 h-4" />
                      {secondsLeft === 0 ? 'Restart' : 'Start Timer'}
                    </>
                  )}
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setTimerRunning(false);
                    setSecondsLeft(presetSeconds);
                  }}
                  className="inline-flex items-center justify-center w-11 h-11 rounded-lg bg-white/10 text-white hover:bg-white/20 transition-colors cursor-pointer"
                  aria-label="Reset rest timer"
                >
                  <RotateCcw className="w-4 h-4" />
                </button>
              </div>
            </div>

            <div className="bg-white border border-[#E0E3E6] rounded-xl p-6">
              <h3 className="text-sm font-semibold text-[#111315] mb-3">Add from Library</h3>
              <select
                value={selectedLibraryGroup}
                onChange={(e) => setSelectedLibraryGroup(e.target.value)}
                aria-label="Filter exercise library by muscle group"
                className="w-full mb-4 px-3 py-2 text-sm border border-[#D6DBE0] rounded-lg bg-[#F9FAFA] text-[#111315]"
              >
                {groups.map((g) => (
                  <option key={g} value={g}>
                    {g === 'All' ? 'All movement groups' : g}
                  </option>
                ))}
              </select>

              <div className="divide-y divide-[#ECEFF1] max-h-[340px] overflow-y-auto pr-1">
                {libraryItems.map((item) => (
                  <div
                    key={item.id}
                    className="py-2.5 flex items-center justify-between gap-3"
                  >
                    <div>
                      <p className="text-sm font-medium text-[#111315]">{item.name}</p>
                      <p className="text-xs text-[#525A62] tabular-nums">
                        {item.group} · {item.defaultSets}×{item.defaultReps}
                      </p>
                    </div>
                    <button
                      type="button"
                      onClick={() => addExercise(item)}
                      className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-md border border-[#D6DBE0] text-xs font-semibold text-[#111315] hover:border-[#111315] hover:bg-[#F6F7F5] transition-colors shrink-0 cursor-pointer min-h-[34px]"
                    >
                      <Plus className="w-3.5 h-3.5" />
                      Add
                    </button>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
