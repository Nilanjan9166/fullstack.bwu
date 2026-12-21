import crypto from 'crypto';
import { Router } from 'express';
import { APP_CONFIG } from '../config/appConfig.js';
import {
  EXERCISE_LIBRARY,
  HERO_IMAGE,
  KEY_METRICS,
  MEMBER_RESULTS,
  STUDIO_SCHEDULE,
  TRAINING_PROGRAMS,
} from '../data/catalog.js';
import { calculateMacros, sanitizeText, validateTrialInput } from '../utils/validation.js';

export const apiRouter = Router();

// Bounded in-memory trial reservations store (avoiding PII exposure via GET endpoints)
const trialReservations = [];

apiRouter.get('/health', (_req, res) => {
  res.json({
    status: 'ok',
    service: 'fit-buddy-backend',
    timestamp: new Date().toISOString(),
  });
});

apiRouter.get('/overview', (_req, res) => {
  res.json({
    heroImage: HERO_IMAGE,
    metrics: KEY_METRICS,
    memberResults: MEMBER_RESULTS,
  });
});

apiRouter.get('/programs', (req, res) => {
  const category = sanitizeText(req.query.category, 40);
  const programs =
    category && category !== 'All'
      ? TRAINING_PROGRAMS.filter((p) => p.category.toLowerCase() === category.toLowerCase())
      : TRAINING_PROGRAMS;

  res.json({ programs, total: programs.length });
});

apiRouter.get('/programs/:id', (req, res) => {
  const id = sanitizeText(req.params.id, 64);
  const program = TRAINING_PROGRAMS.find((p) => p.id === id);
  if (!program) {
    return res.status(404).json({ error: 'Training program not found.' });
  }
  return res.json({ program });
});

apiRouter.get('/exercises', (req, res) => {
  const group = sanitizeText(req.query.group, 40);
  const exercises =
    group && group !== 'All'
      ? EXERCISE_LIBRARY.filter((ex) => ex.group.toLowerCase() === group.toLowerCase())
      : EXERCISE_LIBRARY;

  res.json({ exercises, total: exercises.length });
});

apiRouter.get('/schedule', (req, res) => {
  const day = sanitizeText(req.query.day, 10);
  const sessions =
    day && day !== 'All'
      ? STUDIO_SCHEDULE.filter((s) => s.day.toLowerCase() === day.toLowerCase())
      : STUDIO_SCHEDULE;

  res.json({ sessions, total: sessions.length });
});

apiRouter.post('/macros/calculate', (req, res) => {
  const result = calculateMacros(req.body || {});
  res.json({ result });
});

apiRouter.post('/trials', (req, res) => {
  const { valid, errors, data } = validateTrialInput(req.body || {});
  if (!valid) {
    return res.status(400).json({ error: 'Validation failed.', errors });
  }

  const reference = `FB-${new Date().getFullYear()}-${crypto.randomBytes(3).toString('hex').toUpperCase()}`;
  const entry = {
    reference,
    ...data,
    createdAt: new Date().toISOString(),
  };

  trialReservations.unshift(entry);
  if (trialReservations.length > APP_CONFIG.maxTrialEntries) {
    trialReservations.length = APP_CONFIG.maxTrialEntries;
  }

  return res.status(201).json({
    reference: entry.reference,
    fullName: entry.fullName,
    email: entry.email,
    goal: entry.goal,
    preferredSlot: entry.preferredSlot,
    createdAt: entry.createdAt,
  });
});

apiRouter.use((_req, res) => {
  res.status(404).json({ error: 'API route not found.' });
});
