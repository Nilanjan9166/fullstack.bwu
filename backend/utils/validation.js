const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

const ALLOWED_GOALS = new Set([
  'Build strength & consistency',
  'Improve conditioning & stamina',
  'Lose fat while keeping muscle',
  'Move better & recover faster',
]);

const ALLOWED_SLOTS = new Set([
  'Morning (06:00 – 08:30)',
  'Midday (11:30 – 13:30)',
  'Evening (17:00 – 19:30)',
  'Weekends only',
]);

const ALLOWED_ACTIVITY = new Set([1.2, 1.375, 1.55, 1.725]);

export function sanitizeText(raw, maxLen = 120) {
  return String(raw ?? '')
    .replace(/[\u0000-\u001F\u007F]/g, '')
    .trim()
    .slice(0, maxLen);
}

export function validateTrialInput(body = {}) {
  const errors = {};
  const fullName = sanitizeText(body.fullName, 100);
  const email = sanitizeText(body.email, 160).toLowerCase();
  const goal = sanitizeText(body.goal, 80);
  const preferredSlot = sanitizeText(body.preferredSlot, 60);

  if (fullName.length < 2) {
    errors.fullName = 'Please enter your name (at least 2 characters).';
  }
  if (!EMAIL_PATTERN.test(email)) {
    errors.email = 'Please enter a valid email address.';
  }

  return {
    valid: Object.keys(errors).length === 0,
    errors,
    data: {
      fullName,
      email,
      goal: ALLOWED_GOALS.has(goal) ? goal : 'Build strength & consistency',
      preferredSlot: ALLOWED_SLOTS.has(preferredSlot)
        ? preferredSlot
        : 'Morning (06:00 – 08:30)',
    },
  };
}

export function calculateMacros(input = {}) {
  const unit = input.unit === 'imperial' ? 'imperial' : 'metric';
  const sex = input.sex === 'female' ? 'female' : 'male';
  const rawAge = Number(input.age);
  const age = Number.isFinite(rawAge) ? Math.max(14, Math.min(90, Math.round(rawAge))) : 29;

  const rawHeight = Number(input.height);
  const rawWeight = Number(input.weight);

  const height = Number.isFinite(rawHeight)
    ? unit === 'metric'
      ? Math.max(120, Math.min(230, rawHeight))
      : Math.max(48, Math.min(90, rawHeight))
    : unit === 'metric'
      ? 178
      : 70;

  const weight = Number.isFinite(rawWeight)
    ? unit === 'metric'
      ? Math.max(35, Math.min(220, rawWeight))
      : Math.max(80, Math.min(480, rawWeight))
    : unit === 'metric'
      ? 76
      : 168;

  const parsedActivity = Number(input.activity);
  const activity = ALLOWED_ACTIVITY.has(parsedActivity) ? parsedActivity : 1.55;
  const goal = ['cut', 'maintain', 'build'].includes(input.goal) ? input.goal : 'maintain';

  const kg = unit === 'metric' ? weight : weight * 0.453592;
  const cm = unit === 'metric' ? height : height * 2.54;

  const bmr = 10 * kg + 6.25 * cm - 5 * age + (sex === 'male' ? 5 : -161);
  const tdee = bmr * activity;
  const delta = goal === 'cut' ? -450 : goal === 'build' ? 280 : 0;
  const targetCalories = Math.max(1300, Math.round(tdee + delta));

  const proteinGrams = Math.round(kg * (goal === 'cut' ? 2.1 : 1.9));
  const fatGrams = Math.round((targetCalories * 0.27) / 9);
  const remainingCals = Math.max(0, targetCalories - proteinGrams * 4 - fatGrams * 9);
  const carbGrams = Math.round(remainingCals / 4);
  const totalMacroCals = proteinGrams * 4 + fatGrams * 9 + carbGrams * 4;

  return {
    unit,
    sex,
    age,
    activity,
    goal,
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
}
