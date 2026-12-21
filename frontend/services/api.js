const API_BASE = '/api';

async function requestJson(path, options = {}) {
  const response = await fetch(`${API_BASE}${path}`, {
    headers: {
      'Content-Type': 'application/json',
      ...(options.headers || {}),
    },
    ...options,
  });

  const payload = await response.json().catch(() => ({}));
  if (!response.ok) {
    const error = new Error(payload.error || `Request failed (${response.status})`);
    error.status = response.status;
    error.details = payload.errors || null;
    throw error;
  }
  return payload;
}

export function fetchApiHealth() {
  return requestJson('/health');
}

export function fetchPrograms(category) {
  const query = category && category !== 'All' ? `?category=${encodeURIComponent(category)}` : '';
  return requestJson(`/programs${query}`);
}

export function fetchExercises(group) {
  const query = group && group !== 'All' ? `?group=${encodeURIComponent(group)}` : '';
  return requestJson(`/exercises${query}`);
}

export function fetchSchedule(day) {
  const query = day && day !== 'All' ? `?day=${encodeURIComponent(day)}` : '';
  return requestJson(`/schedule${query}`);
}

export function calculateMacrosApi(input) {
  return requestJson('/macros/calculate', {
    method: 'POST',
    body: JSON.stringify(input),
  });
}

export function submitTrialRequest(formData) {
  return requestJson('/trials', {
    method: 'POST',
    body: JSON.stringify(formData),
  });
}
