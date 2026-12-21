import {
  collection,
  deleteDoc,
  doc,
  getDoc,
  getDocs,
  limit,
  orderBy,
  query,
  serverTimestamp,
  setDoc,
  updateDoc,
  where,
} from 'firebase/firestore';
import { OperationType, db, handleFirestoreError } from './firebaseClient';

// Validation constants synchronized verbatim with firebase-blueprint.json & firestore.rules
const ID_PATTERN = /^[a-zA-Z0-9_-]+$/;
const MAX_ID_LENGTH = 128;
const MAX_SAVED_PROGRAMS = 20;
const MAX_BOOKED_SESSIONS = 30;
const MAX_SESSION_TITLE = 120;
const MAX_DISPLAY_NAME = 100;
const MAX_EMAIL = 160;
const MAX_DATE_LABEL = 60;
const MAX_EXERCISES_COUNT = 100;
const MAX_COMPLETED_SETS = 500;
const MAX_VOLUME_KG = 500000;

function sanitizeId(raw) {
  return String(raw || '')
    .replace(/[^a-zA-Z0-9_-]/g, '')
    .slice(0, MAX_ID_LENGTH);
}

function clampString(raw, maxLen, fallback) {
  const cleaned = String(raw || '').trim().slice(0, maxLen);
  return cleaned.length > 0 ? cleaned : fallback;
}

function clampInt(val, min, max) {
  const n = Math.round(Number(val));
  if (!Number.isFinite(n)) return min;
  return Math.max(min, Math.min(max, n));
}

function sanitizeIdArray(arr, maxLen) {
  if (!Array.isArray(arr)) return [];
  const unique = [];
  for (const item of arr) {
    const clean = sanitizeId(item);
    if (clean && !unique.includes(clean)) {
      unique.push(clean);
    }
    if (unique.length >= maxLen) break;
  }
  return unique;
}

export async function ensureMemberProfile(user) {
  if (!user || !user.uid || !user.email || !ID_PATTERN.test(user.uid)) return;

  const path = `users/${user.uid}/private/profile`;
  const profileRef = doc(db, 'users', user.uid, 'private', 'profile');

  try {
    const existingSnap = await getDoc(profileRef);
    const displayName = clampString(
      user.displayName || user.email.split('@')[0],
      MAX_DISPLAY_NAME,
      'Fit Buddy Member'
    );
    const email = clampString(user.email, MAX_EMAIL, user.email);

    if (!existingSnap.exists()) {
      await setDoc(profileRef, {
        ownerId: user.uid,
        displayName,
        email,
        createdAt: serverTimestamp(),
        updatedAt: serverTimestamp(),
      });
    } else {
      const prev = existingSnap.data();
      if (prev.displayName !== displayName || prev.email !== email) {
        await updateDoc(profileRef, {
          displayName,
          email,
          updatedAt: serverTimestamp(),
        });
      }
    }
  } catch (error) {
    handleFirestoreError(error, OperationType.WRITE, path);
  }
}

export async function loadMemberFitnessState(uid) {
  if (!uid || !ID_PATTERN.test(uid)) return null;

  const userPath = `users/${uid}`;
  const logsPath = `users/${uid}/workoutLogs`;

  try {
    const [stateSnap, logsSnap] = await Promise.all([
      getDoc(doc(db, 'users', uid)),
      getDocs(
        query(
          collection(db, 'users', uid, 'workoutLogs'),
          where('ownerId', '==', uid),
          orderBy('createdAt', 'desc'),
          limit(50)
        )
      ),
    ]);

    const stateData = stateSnap.exists() ? stateSnap.data() : null;
    const workoutLogs = logsSnap.docs.map((d) => ({
      id: d.id,
      ...d.data(),
    }));

    return {
      savedProgramIds: stateData ? sanitizeIdArray(stateData.savedProgramIds, MAX_SAVED_PROGRAMS) : null,
      bookedSessionIds: stateData ? sanitizeIdArray(stateData.bookedSessionIds, MAX_BOOKED_SESSIONS) : null,
      sessionTitle: stateData?.sessionTitle
        ? clampString(stateData.sessionTitle, MAX_SESSION_TITLE, 'Morning Partner Strength')
        : null,
      workoutLogs,
    };
  } catch (error) {
    handleFirestoreError(error, OperationType.GET, `${userPath} | ${logsPath}`);
  }
}

export async function saveMemberFitnessState(uid, state) {
  if (!uid || !ID_PATTERN.test(uid)) return;

  const path = `users/${uid}`;
  const ref = doc(db, 'users', uid);

  const payload = {
    ownerId: uid,
    savedProgramIds: sanitizeIdArray(state.savedProgramIds, MAX_SAVED_PROGRAMS),
    bookedSessionIds: sanitizeIdArray(state.bookedSessionIds, MAX_BOOKED_SESSIONS),
    sessionTitle: clampString(state.sessionTitle, MAX_SESSION_TITLE, 'Morning Partner Strength'),
    updatedAt: serverTimestamp(),
  };

  try {
    const existingSnap = await getDoc(ref);
    if (!existingSnap.exists()) {
      await setDoc(ref, payload);
    } else {
      await updateDoc(ref, {
        savedProgramIds: payload.savedProgramIds,
        bookedSessionIds: payload.bookedSessionIds,
        sessionTitle: payload.sessionTitle,
        updatedAt: serverTimestamp(),
      });
    }
  } catch (error) {
    handleFirestoreError(error, OperationType.WRITE, path);
  }
}

export async function addMemberWorkoutLog(uid, log) {
  if (!uid || !ID_PATTERN.test(uid)) return;

  const logId = sanitizeId(log.id) || `log-${Date.now()}`;
  const path = `users/${uid}/workoutLogs/${logId}`;
  const ref = doc(db, 'users', uid, 'workoutLogs', logId);

  try {
    await setDoc(ref, {
      ownerId: uid,
      title: clampString(log.title, MAX_SESSION_TITLE, 'Fit Buddy Session'),
      dateLabel: clampString(log.dateLabel, MAX_DATE_LABEL, 'Today'),
      exercisesCount: clampInt(log.exercisesCount, 0, MAX_EXERCISES_COUNT),
      completedSets: clampInt(log.completedSets, 0, MAX_COMPLETED_SETS),
      totalVolumeKg: clampInt(log.totalVolumeKg, 0, MAX_VOLUME_KG),
      createdAt: serverTimestamp(),
    });
  } catch (error) {
    handleFirestoreError(error, OperationType.CREATE, path);
  }
}

export async function deleteMemberWorkoutLog(uid, logId) {
  const cleanLogId = sanitizeId(logId);
  if (!uid || !cleanLogId || !ID_PATTERN.test(uid)) return;

  const path = `users/${uid}/workoutLogs/${cleanLogId}`;
  try {
    await deleteDoc(doc(db, 'users', uid, 'workoutLogs', cleanLogId));
  } catch (error) {
    handleFirestoreError(error, OperationType.DELETE, path);
  }
}
