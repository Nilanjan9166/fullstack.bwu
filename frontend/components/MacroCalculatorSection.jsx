import { useMemo, useState } from 'react';

const ACTIVITY_OPTIONS = [
  { value: 1.2, label: 'Mostly seated (0–1 sessions/wk)' },
  { value: 1.375, label: 'Lightly active (2–3 sessions/wk)' },
  { value: 1.55, label: 'Moderately active (3–5 sessions/wk)' },
  { value: 1.725, label: 'Very active (6–7 sessions/wk)' },
];

export function MacroCalculatorSection() {
  const [unit, setUnit] = useState('metric');
  const [sex, setSex] = useState('male');
  const [age, setAge] = useState(29);
  const [heightCm, setHeightCm] = useState(178);
  const [heightIn, setHeightIn] = useState(70);
  const [weightKg, setWeightKg] = useState(76);
  const [weightLb, setWeightLb] = useState(168);
  const [activity, setActivity] = useState(1.55);
  const [goal, setGoal] = useState('maintain');

  const results = useMemo(() => {
    const kg = unit === 'metric' ? weightKg : weightLb * 0.453592;
    const cm = unit === 'metric' ? heightCm : heightIn * 2.54;
    const safeAge = Math.max(14, Math.min(90, age || 25));

    const bmr = 10 * kg + 6.25 * cm - 5 * safeAge + (sex === 'male' ? 5 : -161);
    const tdee = bmr * activity;
    const delta = goal === 'cut' ? -450 : goal === 'build' ? 280 : 0;
    const targetCalories = Math.max(1300, Math.round(tdee + delta));

    const proteinGrams = Math.round(kg * (goal === 'cut' ? 2.1 : 1.9));
    const fatGrams = Math.round((targetCalories * 0.27) / 9);
    const remainingCals = Math.max(0, targetCalories - proteinGrams * 4 - fatGrams * 9);
    const carbGrams = Math.round(remainingCals / 4);

    const totalMacroCals = proteinGrams * 4 + fatGrams * 9 + carbGrams * 4;
    return {
      bmr: Math.round(bmr),
      tdee: Math.round(tdee),
      calories: targetCalories,
      proteinGrams,
      carbGrams,
      fatGrams,
      proteinPct: Math.round(((proteinGrams * 4) / totalMacroCals) * 100),
      carbPct: Math.round(((carbGrams * 4) / totalMacroCals) * 100),
      fatPct: Math.round(((fatGrams * 9) / totalMacroCals) * 100),
    };
  }, [unit, sex, age, heightCm, heightIn, weightKg, weightLb, activity, goal]);

  return (
    <section id="calculator" className="py-16 md:py-24 border-b border-[#E0E3E6] bg-white">
      <div className="max-w-[1200px] mx-auto px-5 md:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
          <div>
            <p className="text-sm font-medium text-[#3F5230] mb-2">03. Nutrition Targets</p>
            <h2
              className="font-display text-4xl md:text-5xl font-bold text-[#111315] leading-[1.02]"
              style={{ textWrap: 'balance' }}
            >
              Daily calorie and macro calculator
            </h2>
          </div>

          <div
            className="inline-flex items-center gap-1 p-1 bg-[#E9ECEE] rounded-lg self-start md:self-auto"
            role="tablist"
            aria-label="Unit system"
          >
            <button
              type="button"
              role="tab"
              aria-selected={unit === 'metric'}
              onClick={() => setUnit('metric')}
              className={`px-3.5 py-2 text-xs font-medium rounded-md transition-colors cursor-pointer whitespace-nowrap min-h-[36px] ${
                unit === 'metric' ? 'bg-[#111315] text-white' : 'text-[#525A62] hover:text-[#111315]'
              }`}
            >
              Metric (kg / cm)
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={unit === 'imperial'}
              onClick={() => setUnit('imperial')}
              className={`px-3.5 py-2 text-xs font-medium rounded-md transition-colors cursor-pointer whitespace-nowrap min-h-[36px] ${
                unit === 'imperial' ? 'bg-[#111315] text-white' : 'text-[#525A62] hover:text-[#111315]'
              }`}
            >
              Imperial (lb / in)
            </button>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
          <div className="lg:col-span-6 space-y-5">
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-medium text-[#525A62] mb-2">Sex</label>
                <div className="grid grid-cols-2 gap-1 p-1 bg-[#E9ECEE] rounded-lg">
                  {['male', 'female'].map((option) => (
                    <button
                      key={option}
                      type="button"
                      onClick={() => setSex(option)}
                      className={`py-2 text-sm font-medium rounded-md capitalize transition-colors cursor-pointer min-h-[38px] ${
                        sex === option ? 'bg-white text-[#111315] shadow-sm' : 'text-[#525A62]'
                      }`}
                    >
                      {option}
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <label htmlFor="calc-age" className="block text-xs font-medium text-[#525A62] mb-2">
                  Age (years)
                </label>
                <input
                  id="calc-age"
                  type="number"
                  min={14}
                  max={90}
                  value={age}
                  onChange={(e) => setAge(Number(e.target.value) || 0)}
                  className="w-full px-3.5 py-2.5 text-sm font-mono tabular-nums border border-[#D6DBE0] rounded-lg bg-[#F9FAFA] text-[#111315] min-h-[44px]"
                />
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div>
                <label htmlFor="calc-height" className="block text-xs font-medium text-[#525A62] mb-2">
                  Height ({unit === 'metric' ? 'cm' : 'inches'})
                </label>
                <input
                  id="calc-height"
                  type="number"
                  min={unit === 'metric' ? 120 : 48}
                  max={unit === 'metric' ? 230 : 90}
                  value={unit === 'metric' ? heightCm : heightIn}
                  onChange={(e) =>
                    unit === 'metric'
                      ? setHeightCm(Number(e.target.value) || 0)
                      : setHeightIn(Number(e.target.value) || 0)
                  }
                  className="w-full px-3.5 py-2.5 text-sm font-mono tabular-nums border border-[#D6DBE0] rounded-lg bg-[#F9FAFA] text-[#111315] min-h-[44px]"
                />
              </div>

              <div>
                <label htmlFor="calc-weight" className="block text-xs font-medium text-[#525A62] mb-2">
                  Weight ({unit === 'metric' ? 'kg' : 'lb'})
                </label>
                <input
                  id="calc-weight"
                  type="number"
                  min={unit === 'metric' ? 35 : 80}
                  max={unit === 'metric' ? 220 : 480}
                  value={unit === 'metric' ? weightKg : weightLb}
                  onChange={(e) =>
                    unit === 'metric'
                      ? setWeightKg(Number(e.target.value) || 0)
                      : setWeightLb(Number(e.target.value) || 0)
                  }
                  className="w-full px-3.5 py-2.5 text-sm font-mono tabular-nums border border-[#D6DBE0] rounded-lg bg-[#F9FAFA] text-[#111315] min-h-[44px]"
                />
              </div>
            </div>

            <div>
              <label htmlFor="calc-activity" className="block text-xs font-medium text-[#525A62] mb-2">
                Weekly training frequency
              </label>
              <select
                id="calc-activity"
                value={activity}
                onChange={(e) => setActivity(Number(e.target.value))}
                className="w-full px-3.5 py-2.5 text-sm border border-[#D6DBE0] rounded-lg bg-[#F9FAFA] text-[#111315] min-h-[44px]"
              >
                {ACTIVITY_OPTIONS.map((opt) => (
                  <option key={opt.value} value={opt.value}>
                    {opt.label}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-xs font-medium text-[#525A62] mb-2">Primary goal</label>
              <div className="grid grid-cols-3 gap-1 p-1 bg-[#E9ECEE] rounded-lg">
                {[
                  { id: 'cut', label: 'Lose Fat' },
                  { id: 'maintain', label: 'Maintain' },
                  { id: 'build', label: 'Build Muscle' },
                ].map((item) => (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => setGoal(item.id)}
                    className={`py-2.5 px-2 text-xs sm:text-sm font-medium rounded-md transition-colors cursor-pointer whitespace-nowrap min-h-[40px] ${
                      goal === item.id ? 'bg-[#111315] text-white' : 'text-[#525A62] hover:text-[#111315]'
                    }`}
                  >
                    {item.label}
                  </button>
                ))}
              </div>
            </div>
          </div>

          <div className="lg:col-span-6 bg-[#F6F7F5] border border-[#E0E3E6] rounded-xl p-6 md:p-8">
            <p className="text-xs font-medium text-[#525A62]">Recommended daily intake</p>
            <div className="mt-2 flex items-baseline gap-2.5">
              <p className="font-display text-6xl font-extrabold text-[#111315] tabular-nums leading-none">
                {results.calories.toLocaleString()}
              </p>
              <span className="text-base font-medium text-[#525A62]">kcal / day</span>
            </div>

            <p className="mt-3 text-sm text-[#525A62] tabular-nums">
              Estimated resting burn: <strong className="text-[#111315]">{results.bmr.toLocaleString()} kcal</strong>
              <span aria-hidden="true"> · </span>
              Maintenance: <strong className="text-[#111315]">{results.tdee.toLocaleString()} kcal</strong>
            </p>

            <div className="mt-7 flex h-3.5 w-full rounded-full overflow-hidden gap-0.5 bg-[#E0E3E6]">
              <div
                style={{ width: `${results.proteinPct}%` }}
                className="bg-[#111315] h-full transition-all duration-200"
                title={`Protein ${results.proteinPct}%`}
              />
              <div
                style={{ width: `${results.carbPct}%` }}
                className="bg-[#3F5230] h-full transition-all duration-200"
                title={`Carbohydrates ${results.carbPct}%`}
              />
              <div
                style={{ width: `${results.fatPct}%` }}
                className="bg-[#C7F233] h-full transition-all duration-200"
                title={`Fats ${results.fatPct}%`}
              />
            </div>

            <div className="mt-6 grid grid-cols-3 gap-4 pt-6 border-t border-[#E0E3E6]">
              <div>
                <p className="text-xs text-[#525A62] flex items-center gap-2">
                  <span className="inline-block w-2.5 h-2.5 rounded-sm bg-[#111315]" aria-hidden="true" />
                  Protein
                </p>
                <p className="mt-1.5 font-mono text-2xl font-semibold text-[#111315] tabular-nums">
                  {results.proteinGrams}g
                </p>
                <p className="text-xs text-[#525A62] tabular-nums">{results.proteinPct}% of energy</p>
              </div>
              <div>
                <p className="text-xs text-[#525A62] flex items-center gap-2">
                  <span className="inline-block w-2.5 h-2.5 rounded-sm bg-[#3F5230]" aria-hidden="true" />
                  Carbs
                </p>
                <p className="mt-1.5 font-mono text-2xl font-semibold text-[#111315] tabular-nums">
                  {results.carbGrams}g
                </p>
                <p className="text-xs text-[#525A62] tabular-nums">{results.carbPct}% of energy</p>
              </div>
              <div>
                <p className="text-xs text-[#525A62] flex items-center gap-2">
                  <span className="inline-block w-2.5 h-2.5 rounded-sm bg-[#C7F233]" aria-hidden="true" />
                  Fats
                </p>
                <p className="mt-1.5 font-mono text-2xl font-semibold text-[#111315] tabular-nums">
                  {results.fatGrams}g
                </p>
                <p className="text-xs text-[#525A62] tabular-nums">{results.fatPct}% of energy</p>
              </div>
            </div>

            <p className="mt-6 text-xs text-[#525A62] leading-relaxed">
              Targets use the Mifflin-St Jeor estimate as a starting point. Adjust by 150–200 kcal
              after two weeks based on bodyweight trends and gym performance.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
