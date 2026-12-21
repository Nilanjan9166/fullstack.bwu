import { ChevronDown, LogOut, Menu, User, X } from 'lucide-react';
import { useEffect, useRef, useState } from 'react';
import { FitBuddyLogo } from './FitBuddyLogo';

const NAV_LINKS = [
  { label: 'Programs', href: '#programs' },
  { label: 'Builder', href: '#builder' },
  { label: 'Schedule', href: '#schedule' },
  { label: 'Calculator', href: '#calculator' },
];

export function Navbar({ user, authReady, onOpenLogin, onSignOut }) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const menuRef = useRef(null);

  useEffect(() => {
    const handleOutside = (e) => {
      if (menuRef.current && !menuRef.current.contains(e.target)) {
        setMenuOpen(false);
      }
    };
    document.addEventListener('mousedown', handleOutside);
    return () => document.removeEventListener('mousedown', handleOutside);
  }, []);

  const firstName = user?.displayName?.split(' ')[0] || user?.email?.split('@')[0] || 'Account';

  return (
    <header className="sticky top-0 z-40 bg-[#F6F7F5]/95 backdrop-blur-sm border-b border-[#E0E3E6]">
      <div className="max-w-[1200px] mx-auto px-5 md:px-8 h-16 flex items-center justify-between gap-8">
        {/* Zone 1: Single-line brand mark */}
        <a
          href="#top"
          className="inline-flex items-center whitespace-nowrap shrink-0 rounded-md focus-visible:outline-2"
          aria-label="Fit Buddy Home"
        >
          <FitBuddyLogo variant="dark" size="md" />
        </a>

        {/* Zone 2: 4 concise single-line nav links */}
        <nav
          className="hidden md:flex items-center gap-7 text-sm font-medium text-[#525A62]"
          aria-label="Primary"
        >
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="whitespace-nowrap shrink-0 py-1 hover:text-[#111315] transition-colors relative after:content-[''] after:absolute after:left-0 after:bottom-0 after:h-[1.5px] after:w-0 after:bg-[#111315] hover:after:w-full after:transition-all after:duration-150"
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* Zone 3: 1 primary action (Sign In or Account dropdown) */}
        <div className="flex items-center gap-3 shrink-0">
          {authReady && user ? (
            <div ref={menuRef} className="relative hidden sm:block">
              <button
                type="button"
                onClick={() => setMenuOpen((prev) => !prev)}
                className="inline-flex items-center gap-2 pl-2 pr-3 py-1.5 rounded-lg border border-[#D6DBE0] bg-white text-sm font-medium text-[#111315] hover:border-[#111315] transition-colors whitespace-nowrap shrink-0 cursor-pointer min-h-[40px]"
                aria-expanded={menuOpen}
                aria-haspopup="menu"
              >
                {user.photoURL ? (
                  <img
                    src={user.photoURL}
                    alt={firstName}
                    referrerPolicy="no-referrer"
                    className="w-6 h-6 rounded-full object-cover"
                  />
                ) : (
                  <span className="w-6 h-6 rounded-full bg-[#111315] text-[#C7F233] text-xs font-bold flex items-center justify-center">
                    {firstName.slice(0, 1).toUpperCase()}
                  </span>
                )}
                <span className="max-w-[120px] truncate">{firstName}</span>
                <ChevronDown className="w-3.5 h-3.5 text-[#525A62]" />
              </button>

              {menuOpen && (
                <div
                  role="menu"
                  className="absolute right-0 mt-2 w-52 bg-white border border-[#E0E3E6] rounded-lg shadow-lg py-1.5 z-50"
                >
                  <div className="px-3.5 py-2 border-b border-[#ECEFF1]">
                    <p className="text-xs font-semibold text-[#111315] truncate">
                      {user.displayName || 'Fit Buddy Member'}
                    </p>
                    <p className="text-[11px] text-[#525A62] truncate">{user.email}</p>
                  </div>
                  <button
                    type="button"
                    role="menuitem"
                    onClick={() => {
                      setMenuOpen(false);
                      onOpenLogin();
                    }}
                    className="w-full px-3.5 py-2 text-left text-sm text-[#111315] hover:bg-[#F6F7F5] flex items-center gap-2 cursor-pointer"
                  >
                    <User className="w-4 h-4 text-[#525A62]" />
                    Account Page
                  </button>
                  <button
                    type="button"
                    role="menuitem"
                    onClick={() => {
                      setMenuOpen(false);
                      onSignOut();
                    }}
                    className="w-full px-3.5 py-2 text-left text-sm text-red-700 hover:bg-red-50 flex items-center gap-2 cursor-pointer"
                  >
                    <LogOut className="w-4 h-4" />
                    Sign Out
                  </button>
                </div>
              )}
            </div>
          ) : (
            <button
              type="button"
              onClick={onOpenLogin}
              className="hidden sm:inline-flex items-center justify-center px-5 py-2.5 text-sm font-semibold rounded-lg bg-[#111315] text-white hover:bg-[#23272B] transition-colors whitespace-nowrap shrink-0 cursor-pointer min-h-[40px]"
            >
              Sign In
            </button>
          )}

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            className="md:hidden inline-flex items-center justify-center w-11 h-11 rounded-lg border border-[#E0E3E6] bg-white text-[#111315] cursor-pointer"
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileOpen}
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {mobileOpen && (
        <div className="md:hidden border-t border-[#E0E3E6] bg-white px-5 py-4">
          <nav className="flex flex-col gap-1" aria-label="Mobile">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMobileOpen(false)}
                className="py-3 text-base font-medium text-[#111315] border-b border-[#F0F2F4] last:border-b-0"
              >
                {link.label}
              </a>
            ))}
          </nav>
          {user ? (
            <div className="mt-4 space-y-2">
              <button
                type="button"
                onClick={() => {
                  setMobileOpen(false);
                  onOpenLogin();
                }}
                className="w-full py-3 px-4 text-sm font-semibold rounded-lg bg-[#111315] text-white min-h-[44px] cursor-pointer"
              >
                Account ({firstName})
              </button>
              <button
                type="button"
                onClick={() => {
                  setMobileOpen(false);
                  onSignOut();
                }}
                className="w-full py-2.5 px-4 text-sm font-medium rounded-lg border border-[#D6DBE0] text-red-700 min-h-[44px] cursor-pointer"
              >
                Sign Out
              </button>
            </div>
          ) : (
            <button
              type="button"
              onClick={() => {
                setMobileOpen(false);
                onOpenLogin();
              }}
              className="mt-4 w-full py-3 px-4 text-sm font-semibold rounded-lg bg-[#111315] text-white min-h-[44px] cursor-pointer"
            >
              Sign In
            </button>
          )}
        </div>
      )}
    </header>
  );
}
