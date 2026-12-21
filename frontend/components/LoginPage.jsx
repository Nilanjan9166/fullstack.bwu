import { signInWithPopup } from 'firebase/auth';
import { ArrowLeft, Check, Dumbbell, LogOut } from 'lucide-react';
import { useState } from 'react';
import { HERO_IMAGE } from '../data/fitBuddyData';
import { auth, googleProvider } from '../services/firebaseClient';
import { FitBuddyLogo } from './FitBuddyLogo';

function GoogleMark() {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" aria-hidden="true" className="shrink-0">
      <path
        fill="#4285F4"
        d="M23.49 12.27c0-.79-.07-1.54-.19-2.27H12v4.51h6.47c-.29 1.48-1.14 2.73-2.4 3.58v3h3.86c2.26-2.09 3.56-5.17 3.56-8.82z"
      />
      <path
        fill="#34A853"
        d="M12 24c3.24 0 5.95-1.08 7.93-2.91l-3.86-3c-1.08.72-2.45 1.16-4.07 1.16-3.13 0-5.78-2.11-6.73-4.96H1.29v3.09C3.26 21.3 7.31 24 12 24z"
      />
      <path
        fill="#FBBC05"
        d="M5.27 14.29c-.25-.72-.38-1.49-.38-2.29s.14-1.57.38-2.29V6.62H1.29C.47 8.24 0 10.06 0 12s.47 3.76 1.29 5.38l3.98-3.09z"
      />
      <path
        fill="#EA4335"
        d="M12 4.75c1.77 0 3.35.61 4.6 1.8l3.42-3.42C17.95 1.19 15.24 0 12 0 7.31 0 3.26 2.7 1.29 6.62l3.98 3.09c.95-2.85 3.6-4.96 6.73-4.96z"
      />
    </svg>
  );
}

function getFriendlyAuthError(error) {
  const code = error?.code || '';
  if (code === 'auth/popup-closed-by-user' || code === 'auth/cancelled-popup-request') {
    return 'Sign-in window was closed before completing. Please try again.';
  }
  if (code === 'auth/popup-blocked') {
    return 'Your browser blocked the sign-in popup. Allow popups for this site and try again.';
  }
  if (code === 'auth/unauthorized-domain') {
    return 'This preview domain is not yet authorized in the Firebase Console Authentication settings.';
  }
  if (code === 'auth/network-request-failed') {
    return 'Network error while connecting to Google sign-in. Check your connection and retry.';
  }
  return error?.message || 'Unable to sign in right now. Please try again.';
}

export function LoginPage({ user, onBack, onSignOut }) {
  const [signingIn, setSigningIn] = useState(false);
  const [errorMessage, setErrorMessage] = useState('');
  const [imageError, setImageError] = useState(false);

  const handleGoogleSignIn = async () => {
    setErrorMessage('');
    setSigningIn(true);
    try {
      await signInWithPopup(auth, googleProvider);
      onBack();
    } catch (error) {
      setErrorMessage(getFriendlyAuthError(error));
    } finally {
      setSigningIn(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#F6F7F5] text-[#111315] grid grid-cols-1 lg:grid-cols-12">
      {/* Left editorial brand visual panel */}
      <div className="hidden lg:flex lg:col-span-6 relative bg-[#111315] overflow-hidden flex-col justify-between p-10">
        {!imageError ? (
          <img
            src={HERO_IMAGE.src}
            alt={HERO_IMAGE.alt}
            referrerPolicy="no-referrer"
            onError={() => setImageError(true)}
            className="absolute inset-0 w-full h-full object-cover object-top opacity-75"
          />
        ) : (
          <div className="absolute inset-0 bg-gradient-to-br from-[#1C211E] via-[#273125] to-[#111315]" />
        )}

        <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/35 to-black/45" />

        <div className="relative z-10">
          <FitBuddyLogo variant="light" size="md" />
        </div>

        <div className="relative z-10 max-w-md">
          <p className="text-sm font-medium text-[#C7F233] mb-3">
            Member Account & Cloud Sync
          </p>
          <h2
            className="font-display text-5xl font-extrabold text-white leading-[0.98]"
            style={{ textWrap: 'balance' }}
          >
            Every saved program, rack booking, and workout log in one place.
          </h2>
          <p className="mt-4 text-sm text-neutral-200 leading-relaxed">
            Sign in with Google to back up your Fit Buddy training history and access your plan
            from any device.
          </p>
        </div>
      </div>

      {/* Right authentication panel */}
      <div className="lg:col-span-6 flex flex-col justify-between p-6 sm:p-10 md:p-14">
        <div className="flex items-center justify-between gap-4">
          <button
            type="button"
            onClick={onBack}
            className="inline-flex items-center gap-2 text-sm font-medium text-[#525A62] hover:text-[#111315] transition-colors cursor-pointer min-h-[40px]"
          >
            <ArrowLeft className="w-4 h-4" />
            Back to Fit Buddy
          </button>

          <div className="lg:hidden">
            <FitBuddyLogo variant="dark" size="sm" />
          </div>
        </div>

        <div className="w-full max-w-md mx-auto py-12">
          {user ? (
            <div className="bg-white border border-[#E0E3E6] rounded-xl p-7 md:p-8">
              <div className="inline-flex items-center justify-center w-11 h-11 rounded-full bg-[#3F5230] text-white mb-5">
                <Check className="w-5 h-5" />
              </div>

              <h1 className="font-display text-4xl font-bold text-[#111315] leading-tight">
                You are signed in
              </h1>
              <p className="mt-2 text-sm text-[#525A62]">
                Your programs, booked sessions, and workout logs are synced to your account.
              </p>

              <div className="mt-6 pt-5 border-t border-[#ECEFF1] flex items-center gap-3.5">
                {user.photoURL ? (
                  <img
                    src={user.photoURL}
                    alt={user.displayName || 'Member avatar'}
                    referrerPolicy="no-referrer"
                    className="w-11 h-11 rounded-full object-cover border border-[#E0E3E6]"
                  />
                ) : (
                  <div className="w-11 h-11 rounded-full bg-[#111315] text-[#C7F233] font-display text-lg font-bold flex items-center justify-center">
                    {(user.displayName || user.email || 'FB').slice(0, 2).toUpperCase()}
                  </div>
                )}
                <div className="min-w-0">
                  <p className="text-sm font-semibold text-[#111315] truncate">
                    {user.displayName || 'Fit Buddy Member'}
                  </p>
                  <p className="text-xs text-[#525A62] truncate">{user.email}</p>
                </div>
              </div>

              <div className="mt-7 flex flex-col gap-3">
                <button
                  type="button"
                  onClick={onBack}
                  className="w-full py-3 px-4 rounded-lg bg-[#C7F233] text-[#111315] text-sm font-semibold hover:bg-[#B5E020] transition-colors cursor-pointer min-h-[46px]"
                >
                  Continue to Fit Buddy
                </button>
                <button
                  type="button"
                  onClick={onSignOut}
                  className="w-full inline-flex items-center justify-center gap-2 py-3 px-4 rounded-lg border border-[#D6DBE0] bg-white text-[#111315] text-sm font-medium hover:border-[#111315] transition-colors cursor-pointer min-h-[46px]"
                >
                  <LogOut className="w-4 h-4" />
                  Sign Out
                </button>
              </div>
            </div>
          ) : (
            <div className="bg-white border border-[#E0E3E6] rounded-xl p-7 md:p-8">
              <div className="mb-6">
                <div className="inline-flex items-center justify-center w-10 h-10 rounded-lg bg-[#111315] text-[#C7F233] mb-4">
                  <Dumbbell className="w-5 h-5" />
                </div>
                <h1
                  className="font-display text-4xl md:text-5xl font-bold text-[#111315] leading-[1.02]"
                  style={{ textWrap: 'balance' }}
                >
                  Sign in to Fit Buddy
                </h1>
                <p className="mt-2.5 text-sm text-[#525A62] leading-relaxed">
                  Use your Google account via Firebase Authentication to save your workout history
                  and keep your class bookings synced.
                </p>
              </div>

              {errorMessage && (
                <div
                  role="alert"
                  className="mb-5 p-3.5 rounded-lg border border-red-200 bg-red-50 text-xs text-red-800 leading-relaxed"
                >
                  {errorMessage}
                </div>
              )}

              <button
                type="button"
                onClick={handleGoogleSignIn}
                disabled={signingIn}
                className="w-full inline-flex items-center justify-center gap-3 py-3.5 px-5 rounded-lg bg-[#111315] text-white text-sm font-semibold hover:bg-[#23272B] disabled:opacity-60 disabled:cursor-not-allowed transition-colors cursor-pointer min-h-[48px]"
              >
                <GoogleMark />
                {signingIn ? 'Opening Google Sign-In…' : 'Continue with Google'}
              </button>

              <div className="mt-6 pt-6 border-t border-[#ECEFF1] space-y-2.5 text-xs text-[#525A62]">
                <p>What syncs when you sign in:</p>
                <ul className="space-y-1.5 text-[#353B41]">
                  <li>· Saved 4–8 week training programs</li>
                  <li>· Booked weekly studio partner classes</li>
                  <li>· Completed workout logs and lifted volume</li>
                </ul>
              </div>

              <button
                type="button"
                onClick={onBack}
                className="mt-6 w-full py-2.5 px-4 rounded-lg border border-[#E0E3E6] text-xs font-medium text-[#525A62] hover:text-[#111315] hover:border-[#111315] transition-colors cursor-pointer min-h-[40px]"
              >
                Continue browsing as guest
              </button>
            </div>
          )}
        </div>

        <p className="text-xs text-[#525A62] text-center lg:text-left">
          Protected with Firebase Authentication · © {new Date().getFullYear()} Fit Buddy
        </p>
      </div>
    </div>
  );
}
