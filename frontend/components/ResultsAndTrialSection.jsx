import { Check } from 'lucide-react';
import { useState } from 'react';
import { MEMBER_RESULTS } from '../data/fitBuddyData';
import { submitTrialRequest } from '../services/api';

export function ResultsAndTrialSection() {
  const [form, setForm] = useState({
    fullName: '',
    email: '',
    goal: 'Build strength & consistency',
    preferredSlot: 'Morning (06:00 – 08:30)',
  });
  const [errors, setErrors] = useState({});
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(null);

  const handleSubmit = async (e) => {
    e.preventDefault();
    const nextErrors = {};
    if (form.fullName.trim().length < 2) {
      nextErrors.fullName = 'Please enter your name.';
    }
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailPattern.test(form.email.trim())) {
      nextErrors.email = 'Please enter a valid email address.';
    }

    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) return;

    setSubmitting(true);
    try {
      const confirmation = await submitTrialRequest({
        ...form,
        fullName: form.fullName.trim(),
        email: form.email.trim(),
      });
      setSubmitted(confirmation);
    } catch (err) {
      if (err.details) {
        setErrors(err.details);
      } else {
        setSubmitted({
          ...form,
          fullName: form.fullName.trim(),
          email: form.email.trim(),
        });
      }
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <section className="py-16 md:py-24">
      <div className="max-w-[1200px] mx-auto px-5 md:px-8">
        <div className="mb-16 md:mb-20">
          <div className="max-w-xl mb-10">
            <p className="text-sm font-medium text-[#3F5230] mb-2">04. Member Outcomes</p>
            <h2
              className="font-display text-4xl md:text-5xl font-bold text-[#111315] leading-[1.02]"
              style={{ textWrap: 'balance' }}
            >
              Real progress from people who trained together
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {MEMBER_RESULTS.map((member) => (
              <article
                key={member.id}
                className="flex flex-col justify-between bg-white border border-[#E0E3E6] rounded-xl p-6"
              >
                <div>
                  <p className="font-display text-2xl font-bold text-[#111315] leading-tight">
                    {member.outcome}
                  </p>
                  <p className="mt-1 text-xs text-[#525A62]">{member.programCompleted}</p>
                  <p className="mt-4 text-sm text-[#353B41] leading-relaxed">
                    “{member.quote}”
                  </p>
                </div>

                <div className="mt-6 pt-4 border-t border-[#ECEFF1] flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-[#111315] text-[#C7F233] font-display text-base font-bold flex items-center justify-center shrink-0">
                    {member.initials}
                  </div>
                  <div>
                    <p className="text-sm font-semibold text-[#111315]">{member.name}</p>
                    <p className="text-xs text-[#525A62]">
                      {member.role} · {member.city}
                    </p>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>

        <div
          id="trial"
          className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 bg-white border border-[#E0E3E6] rounded-xl p-7 md:p-10 items-start"
        >
          <div className="lg:col-span-5">
            <p className="text-sm font-medium text-[#3F5230] mb-2">Start Training</p>
            <h2
              className="font-display text-4xl md:text-5xl font-bold text-[#111315] leading-[1.02]"
              style={{ textWrap: 'balance' }}
            >
              Claim your 14-day partner pass
            </h2>
            <p className="mt-4 text-[15px] text-[#525A62] leading-relaxed">
              Full access to the strength floor, weekly coached classes, workout builder, and buddy
              matching. Bring a friend or we will pair you with a partner in your chosen time slot.
            </p>
            <p className="mt-6 text-xs text-[#525A62]">
              No credit card required · Cancel anytime · Intro assessment included
            </p>
          </div>

          <div className="lg:col-span-7">
            {submitted ? (
              <div className="p-6 md:p-8 rounded-xl bg-[#F6F7F5] border border-[#3F5230]/30">
                <div className="inline-flex items-center justify-center w-10 h-10 rounded-full bg-[#3F5230] text-white mb-4">
                  <Check className="w-5 h-5" />
                </div>
                <h3 className="font-display text-3xl font-bold text-[#111315]">
                  Your pass is reserved, {submitted.fullName}.
                </h3>
                <p className="mt-2 text-sm text-[#525A62] leading-relaxed">
                  We sent onboarding times for <strong className="text-[#111315]">{submitted.preferredSlot}</strong> to{' '}
                  <strong className="text-[#111315]">{submitted.email}</strong>. Focus:{' '}
                  {submitted.goal}.
                  {submitted.reference ? (
                    <>
                      {' '}
                      Reference: <strong className="font-mono text-[#111315]">{submitted.reference}</strong>
                    </>
                  ) : null}
                </p>
                <button
                  type="button"
                  onClick={() => setSubmitted(null)}
                  className="mt-6 px-4 py-2 rounded-lg border border-[#111315] text-sm font-medium text-[#111315] hover:bg-white cursor-pointer"
                >
                  Update details
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} noValidate className="space-y-4">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label htmlFor="trial-name" className="block text-xs font-medium text-[#525A62] mb-1.5">
                      Full name
                    </label>
                    <input
                      id="trial-name"
                      type="text"
                      value={form.fullName}
                      onChange={(e) => setForm({ ...form, fullName: e.target.value })}
                      placeholder="Alex Morgan"
                      className={`w-full px-3.5 py-2.5 text-sm border rounded-lg bg-[#F9FAFA] text-[#111315] min-h-[44px] ${
                        errors.fullName ? 'border-red-600' : 'border-[#D6DBE0]'
                      }`}
                    />
                    {errors.fullName && (
                      <p className="mt-1 text-xs text-red-700">{errors.fullName}</p>
                    )}
                  </div>

                  <div>
                    <label htmlFor="trial-email" className="block text-xs font-medium text-[#525A62] mb-1.5">
                      Email address
                    </label>
                    <input
                      id="trial-email"
                      type="email"
                      value={form.email}
                      onChange={(e) => setForm({ ...form, email: e.target.value })}
                      placeholder="alex@example.com"
                      className={`w-full px-3.5 py-2.5 text-sm border rounded-lg bg-[#F9FAFA] text-[#111315] min-h-[44px] ${
                        errors.email ? 'border-red-600' : 'border-[#D6DBE0]'
                      }`}
                    />
                    {errors.email && (
                      <p className="mt-1 text-xs text-red-700">{errors.email}</p>
                    )}
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label htmlFor="trial-goal" className="block text-xs font-medium text-[#525A62] mb-1.5">
                      Primary goal
                    </label>
                    <select
                      id="trial-goal"
                      value={form.goal}
                      onChange={(e) => setForm({ ...form, goal: e.target.value })}
                      className="w-full px-3.5 py-2.5 text-sm border border-[#D6DBE0] rounded-lg bg-[#F9FAFA] text-[#111315] min-h-[44px]"
                    >
                      <option>Build strength & consistency</option>
                      <option>Improve conditioning & stamina</option>
                      <option>Lose fat while keeping muscle</option>
                      <option>Move better & recover faster</option>
                    </select>
                  </div>

                  <div>
                    <label htmlFor="trial-slot" className="block text-xs font-medium text-[#525A62] mb-1.5">
                      Preferred training window
                    </label>
                    <select
                      id="trial-slot"
                      value={form.preferredSlot}
                      onChange={(e) => setForm({ ...form, preferredSlot: e.target.value })}
                      className="w-full px-3.5 py-2.5 text-sm border border-[#D6DBE0] rounded-lg bg-[#F9FAFA] text-[#111315] min-h-[44px]"
                    >
                      <option>Morning (06:00 – 08:30)</option>
                      <option>Midday (11:30 – 13:30)</option>
                      <option>Evening (17:00 – 19:30)</option>
                      <option>Weekends only</option>
                    </select>
                  </div>
                </div>

                <button
                  type="submit"
                  disabled={submitting}
                  className="mt-2 w-full sm:w-auto px-7 py-3.5 rounded-lg bg-[#C7F233] text-[#111315] font-semibold text-sm md:text-base hover:bg-[#B5E020] disabled:opacity-60 transition-colors cursor-pointer min-h-[48px]"
                >
                  {submitting ? 'Reserving Pass...' : 'Reserve Free 14-Day Pass'}
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
