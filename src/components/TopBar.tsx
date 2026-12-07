import { useState } from 'react';
import { Menu, X } from 'lucide-react';
import { AppView, UserSession } from '../types/property';

interface TopBarProps {
  activeView: AppView;
  onNavigate: (view: AppView) => void;
  onOpenListModal: () => void;
  onOpenAuthModal: () => void;
  user: UserSession | null;
  savedCount: number;
}

export function TopBar({
  activeView,
  onNavigate,
  onOpenListModal,
  onOpenAuthModal,
  user,
  savedCount,
}: TopBarProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const navItems: { id: AppView; label: string }[] = [
    { id: 'home', label: 'Home' },
    { id: 'listings', label: 'Properties' },
    { id: 'dashboard', label: 'Dashboard' },
    { id: 'blueprint', label: 'Blueprint' },
  ];

  const handleNav = (view: AppView) => {
    onNavigate(view);
    setMobileMenuOpen(false);
  };

  return (
    <header className="sticky top-0 z-40 bg-[#F8F9FA]/95 backdrop-blur-sm border-b border-slate-200/90">
      <div className="max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-8">
        {/* Zone 1: Plotify Real Estates Emblem + Single-line Wordmark */}
        <button
          type="button"
          onClick={() => handleNav('home')}
          className="inline-flex items-center gap-2.5 text-lg sm:text-xl font-semibold tracking-tight text-[#0B2545] whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#0B2545]"
          style={{ fontFamily: 'var(--font-display)' }}
        >
          <img
            src="/assets/aistudio/image_8c98f233.png"
            alt="Plotify Real Estates crest"
            className="w-9 h-9 rounded-full object-cover border border-[#C59B27]/60 shrink-0"
          />
          <span>Plotify Real Estates</span>
        </button>

        {/* Zone 2: 5 concise single-line nav links */}
        <nav
          aria-label="Primary Navigation"
          className="hidden md:flex items-center gap-7 text-sm font-medium text-slate-600"
        >
          {navItems.map((item) => {
            const isActive = activeView === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => handleNav(item.id)}
                className={`whitespace-nowrap shrink-0 py-1 border-b-2 transition-colors duration-150 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#0B2545] ${
                  isActive
                    ? 'text-[#0B2545] border-[#0B2545]'
                    : 'border-transparent hover:text-[#0B2545] hover:border-slate-300'
                }`}
              >
                {item.label}
              </button>
            );
          })}
          <button
            type="button"
            onClick={onOpenAuthModal}
            className="whitespace-nowrap shrink-0 py-1 border-b-2 border-transparent text-slate-600 hover:text-[#0B2545] hover:border-slate-300 transition-colors duration-150 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#0B2545]"
          >
            {user ? `${user.name.split(' ')[0]}${savedCount > 0 ? ` (${savedCount})` : ''}` : 'Sign In'}
          </button>
        </nav>

        {/* Zone 3: 1 Primary Action + Mobile Menu Trigger */}
        <div className="flex items-center gap-3 shrink-0">
          <button
            type="button"
            onClick={onOpenListModal}
            className="hidden sm:inline-flex items-center justify-center px-4 py-2.5 min-h-[40px] text-sm font-semibold text-white bg-[#0B2545] hover:bg-[#143A66] rounded-lg transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0B2545]"
          >
            List Property
          </button>

          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileMenuOpen}
            className="md:hidden inline-flex items-center justify-center w-11 h-11 rounded-lg border border-slate-200 text-slate-700 hover:bg-slate-100 cursor-pointer"
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div className="md:hidden border-t border-slate-200 bg-white px-4 py-4 space-y-2">
          {navItems.map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => handleNav(item.id)}
              className={`w-full text-left px-3 py-3 min-h-[44px] rounded-lg text-sm font-medium transition-colors cursor-pointer ${
                activeView === item.id
                  ? 'bg-[#0B2545]/10 text-[#0B2545]'
                  : 'text-slate-700 hover:bg-slate-50'
              }`}
            >
              {item.label}
            </button>
          ))}
          <button
            type="button"
            onClick={() => {
              setMobileMenuOpen(false);
              onOpenAuthModal();
            }}
            className="w-full text-left px-3 py-3 min-h-[44px] rounded-lg text-sm font-medium text-slate-700 hover:bg-slate-50 cursor-pointer"
          >
            {user ? `Account · ${user.name}` : 'Sign In / Create Account'}
          </button>
          <div className="pt-2">
            <button
              type="button"
              onClick={() => {
                setMobileMenuOpen(false);
                onOpenListModal();
              }}
              className="w-full px-4 py-3 min-h-[44px] text-sm font-semibold text-white bg-[#0B2545] hover:bg-[#143A66] rounded-lg cursor-pointer"
            >
              List Property
            </button>
          </div>
        </div>
      )}
    </header>
  );
}
