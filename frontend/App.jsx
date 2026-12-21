import { onAuthStateChanged, signOut } from 'firebase/auth';
import { useEffect, useRef, useState } from 'react';
import { FirebaseErrorBoundary } from './components/FirebaseErrorBoundary';
import { Footer } from './components/Footer';
import { HeroSection } from './components/HeroSection';
import { LoginPage } from './components/LoginPage';
import { MacroCalculatorSection } from './components/MacroCalculatorSection';
import { Navbar } from './components/Navbar';
import { ProgramsSection } from './components/ProgramsSection';
import { ResultsAndTrialSection } from './components/ResultsAndTrialSection';
import { ScheduleSection } from './components/ScheduleSection';
import { WorkoutBuilderSection } from './components/WorkoutBuilderSection';
import { EXERCISE_LIBRARY } from './data/fitBuddyData';
import { auth } from './services/firebaseClient';
import {
  addMemberWorkoutLog,
  deleteMemberWorkoutLog,
  ensureMemberProfile,
  loadMemberFitnessState,
  saveMemberFitnessState,
} from './services/firebaseSync';

const STORAGE_KEYS = {
  savedPrograms: 'fitbuddy_saved_programs_v1',
  bookedSessions: 'fitbuddy_booked_sessions_v1',
  workoutLogs: 'fitbuddy_workout_logs_v1',
  activeExercises: 'fitbuddy_active_exercises_v1',
};

const DEFAULT_EXERCISES = [
  {
    uid: 'default-1',
    name: EXERCISE_LIBRARY[0].name,
    group: EXERCISE_LIBRARY[0].group,
    sets: 4,
    reps: '6',
    weightKg: 70,
    completedSets: 0,
  },
  {
    uid: 'default-2',
    name: EXERCISE_LIBRARY[3].name,
    group: EXERCISE_LIBRARY[3].group,
    sets: 4,
    reps: '6',
    weightKg: 60,
    completedSets: 0,
  },
  {
    uid: 'default-3',
    name: EXERCISE_LIBRARY[6].name,
    group: EXERCISE_LIBRARY[6].group,
    sets: 3,
    reps: '10',
    weightKg: 24,
    completedSets: 0,
  },
  {
    uid: 'default-4',
    name: EXERCISE_LIBRARY[8].name,
    group: EXERCISE_LIBRARY[8].group,
    sets: 4,
    reps: '15',
    weightKg: 20,
    completedSets: 0,
  },
];

function readStorage(key, fallback) {
  try {
    const raw = window.localStorage.getItem(key);
    return raw ? JSON.parse(raw) : fallback;
  } catch {
    return fallback;
  }
}

function FitBuddyApp() {
  const [user, setUser] = useState(null);
  const [authReady, setAuthReady] = useState(false);
  const [showLoginPage, setShowLoginPage] = useState(false);
  const cloudHydratedRef = useRef(false);

  const [savedProgramIds, setSavedProgramIds] = useState(() =>
    readStorage(STORAGE_KEYS.savedPrograms, ['iron-foundation'])
  );
  const [bookedSessionIds, setBookedSessionIds] = useState(() =>
    readStorage(STORAGE_KEYS.bookedSessions, [])
  );
  const [workoutLogs, setWorkoutLogs] = useState(() =>
    readStorage(STORAGE_KEYS.workoutLogs, [])
  );
  const [sessionTitle, setSessionTitle] = useState('Morning Partner Strength');
  const [activeExercises, setActiveExercises] = useState(() =>
    readStorage(STORAGE_KEYS.activeExercises, DEFAULT_EXERCISES)
  );

  // Subscribe to Firebase Authentication state
  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (nextUser) => {
      setUser(nextUser);
      setAuthReady(true);
      if (!nextUser) {
        cloudHydratedRef.current = false;
      }
    });
    return unsubscribe;
  }, []);

  // Load member profile & cloud state once authenticated
  useEffect(() => {
    const uid = user?.uid;
    if (!authReady || !uid) return;

    let cancelled = false;
    (async () => {
      await ensureMemberProfile(user);
      const cloud = await loadMemberFitnessState(uid);
      if (cancelled) return;
      if (cloud) {
        if (cloud.savedProgramIds) setSavedProgramIds(cloud.savedProgramIds);
        if (cloud.bookedSessionIds) setBookedSessionIds(cloud.bookedSessionIds);
        if (cloud.sessionTitle) setSessionTitle(cloud.sessionTitle);
        if (Array.isArray(cloud.workoutLogs)) setWorkoutLogs(cloud.workoutLogs);
      }
      cloudHydratedRef.current = true;
    })().catch((err) => {
      console.error('Failed to hydrate member state:', err);
    });

    return () => {
      cancelled = true;
    };
  }, [authReady, user]);

  // Persist local guest copy
  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEYS.savedPrograms, JSON.stringify(savedProgramIds));
    } catch {
      // Ignore quota errors
    }
  }, [savedProgramIds]);

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEYS.bookedSessions, JSON.stringify(bookedSessionIds));
    } catch {
      // Ignore quota errors
    }
  }, [bookedSessionIds]);

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEYS.workoutLogs, JSON.stringify(workoutLogs));
    } catch {
      // Ignore quota errors
    }
  }, [workoutLogs]);

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEYS.activeExercises, JSON.stringify(activeExercises));
    } catch {
      // Ignore quota errors
    }
  }, [activeExercises]);

  // Debounced cloud sync for authenticated member state (>= 1.2s to protect write quota)
  useEffect(() => {
    const uid = user?.uid;
    if (!authReady || !uid || !cloudHydratedRef.current) return;

    const timer = window.setTimeout(() => {
      saveMemberFitnessState(uid, {
        savedProgramIds,
        bookedSessionIds,
        sessionTitle,
      }).catch((err) => console.error('Cloud sync failed:', err));
    }, 1200);

    return () => window.clearTimeout(timer);
  }, [authReady, user?.uid, savedProgramIds, bookedSessionIds, sessionTitle]);

  const scrollToTrial = () => {
    setShowLoginPage(false);
    window.setTimeout(() => {
      document.getElementById('trial')?.scrollIntoView({ behavior: 'smooth' });
    }, 50);
  };

  const handleOpenLogin = () => {
    setShowLoginPage(true);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleSignOut = async () => {
    try {
      await signOut(auth);
      setShowLoginPage(false);
    } catch (error) {
      console.error('Sign out failed:', error);
    }
  };

  const handleToggleSaveProgram = (id) => {
    setSavedProgramIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const handleToggleBookSession = (id) => {
    setBookedSessionIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const handleLoadProgramToBuilder = (program) => {
    const firstDay = program.split[0];
    if (!firstDay) return;
    setSessionTitle(`${program.title} — ${firstDay.day}`);
    const parsedEntries = firstDay.exercises.map((raw, idx) => {
      const match = raw.match(/^(.*?)\s+(\d+)x([^\s]+)$/);
      const name = match ? match[1] : raw;
      const sets = match ? Math.max(1, parseInt(match[2], 10)) : 3;
      const reps = match ? match[3] : '10';
      return {
        uid: `${program.id}-${Date.now()}-${idx}`,
        name,
        group: program.category,
        sets,
        reps,
        weightKg: program.category === 'Mobility' ? 0 : 20,
        completedSets: 0,
      };
    });
    setActiveExercises(parsedEntries);
  };

  const handleSaveWorkout = (log) => {
    setWorkoutLogs((prev) => [log, ...prev]);
    if (user?.uid) {
      addMemberWorkoutLog(user.uid, log).catch((err) =>
        console.error('Failed to save workout log to cloud:', err)
      );
    }
  };

  const handleDeleteLog = (id) => {
    setWorkoutLogs((prev) => prev.filter((entry) => entry.id !== id));
    if (user?.uid) {
      deleteMemberWorkoutLog(user.uid, id).catch((err) =>
        console.error('Failed to delete workout log from cloud:', err)
      );
    }
  };

  if (showLoginPage) {
    return (
      <LoginPage
        user={user}
        onBack={() => setShowLoginPage(false)}
        onSignOut={handleSignOut}
      />
    );
  }

  return (
    <div className="min-h-screen flex flex-col bg-[#F6F7F5] text-[#111315]">
      <Navbar
        user={user}
        authReady={authReady}
        onOpenLogin={handleOpenLogin}
        onSignOut={handleSignOut}
      />

      <main className="flex-1">
        <HeroSection onJoinClick={scrollToTrial} />
        <ProgramsSection
          savedProgramIds={savedProgramIds}
          onToggleSaveProgram={handleToggleSaveProgram}
          onLoadProgramToBuilder={handleLoadProgramToBuilder}
        />
        <WorkoutBuilderSection
          sessionTitle={sessionTitle}
          onSessionTitleChange={setSessionTitle}
          exercises={activeExercises}
          onExercisesChange={setActiveExercises}
          workoutLogs={workoutLogs}
          onSaveWorkout={handleSaveWorkout}
          onDeleteLog={handleDeleteLog}
        />
        <ScheduleSection
          bookedSessionIds={bookedSessionIds}
          onToggleBookSession={handleToggleBookSession}
        />
        <MacroCalculatorSection />
        <ResultsAndTrialSection />
      </main>

      <Footer />
    </div>
  );
}

export default function App() {
  return (
    <FirebaseErrorBoundary>
      <FitBuddyApp />
    </FirebaseErrorBoundary>
  );
}
