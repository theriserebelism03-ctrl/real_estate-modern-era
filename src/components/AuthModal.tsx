import { useState } from 'react';
import { X } from 'lucide-react';
import { UserSession } from '../types/property';

interface AuthModalProps {
  currentUser: UserSession | null;
  onClose: () => void;
  onLogin: (user: UserSession) => void;
  onLogout: () => void;
}

export function AuthModal({ currentUser, onClose, onLogin, onLogout }: AuthModalProps) {
  const [mode, setMode] = useState<'signin' | 'signup'>('signin');
  const [role, setRole] = useState<UserSession['role']>('Buyer / Renter');
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.includes('@') || password.length < 4) {
      setError('Enter a valid email address and password (at least 4 characters).');
      return;
    }
    const displayName =
      name.trim() ||
      email
        .split('@')[0]
        .replace(/[._]/g, ' ')
        .replace(/\b\w/g, (c) => c.toUpperCase());

    onLogin({
      name: displayName,
      email: email.trim(),
      role,
    });
  };

  return (
    <div
      className="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-xs flex items-center justify-center p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="auth-modal-title"
    >
      <div className="bg-white w-full max-w-md rounded-2xl border border-slate-200 shadow-2xl overflow-hidden">
        <div className="px-6 py-4 border-b border-slate-200 flex items-center justify-between">
          <h2 id="auth-modal-title" className="text-lg font-semibold text-[#0B2545]" style={{ fontFamily: 'var(--font-sans)' }}>
            {currentUser ? 'Plotify Account' : mode === 'signin' ? 'Sign In to Plotify' : 'Create Plotify Account'}
          </h2>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close authentication modal"
            className="w-10 h-10 rounded-lg border border-slate-200 flex items-center justify-center text-slate-600 hover:bg-slate-50 cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {currentUser ? (
          <div className="p-6 space-y-5">
            <div className="p-4 bg-slate-50 border border-slate-200 rounded-xl space-y-1">
              <p className="text-xs text-[#0B2545] font-semibold">{currentUser.role}</p>
              <p className="text-base font-semibold text-slate-900">{currentUser.name}</p>
              <p className="text-xs text-slate-500">{currentUser.email}</p>
            </div>
            <div className="flex justify-end gap-3">
              <button
                type="button"
                onClick={onLogout}
                className="px-4 py-2.5 min-h-[44px] border border-slate-200 text-slate-700 text-sm font-medium rounded-lg hover:bg-slate-50 cursor-pointer"
              >
                Sign Out
              </button>
              <button
                type="button"
                onClick={onClose}
                className="px-4 py-2.5 min-h-[44px] bg-[#0B2545] text-white text-sm font-semibold rounded-lg hover:bg-[#143A66] cursor-pointer"
              >
                Continue Browsing
              </button>
            </div>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="p-6 space-y-4">
            <div className="grid grid-cols-2 gap-1 p-1 bg-slate-100 rounded-lg">
              <button
                type="button"
                onClick={() => setMode('signin')}
                className={`py-2 text-xs font-semibold rounded-md cursor-pointer ${
                  mode === 'signin' ? 'bg-white text-[#0B2545] shadow-xs' : 'text-slate-600'
                }`}
              >
                Sign In
              </button>
              <button
                type="button"
                onClick={() => setMode('signup')}
                className={`py-2 text-xs font-semibold rounded-md cursor-pointer ${
                  mode === 'signup' ? 'bg-white text-[#0B2545] shadow-xs' : 'text-slate-600'
                }`}
              >
                Sign Up
              </button>
            </div>

            <div>
              <label className="block text-xs font-medium text-slate-700 mb-1.5">Account Role</label>
              <div className="grid grid-cols-2 gap-2">
                {(['Buyer / Renter', 'Agent / Owner'] as const).map((r) => (
                  <button
                    key={r}
                    type="button"
                    onClick={() => setRole(r)}
                    className={`py-2 px-3 text-xs font-medium rounded-lg border text-center cursor-pointer transition-colors ${
                      role === r
                        ? 'border-[#0B2545] bg-[#0B2545]/10 text-[#0B2545]'
                        : 'border-slate-200 text-slate-700 hover:bg-slate-50'
                    }`}
                  >
                    {r}
                  </button>
                ))}
              </div>
            </div>

            {mode === 'signup' && (
              <div>
                <label htmlFor="auth-name" className="block text-xs font-medium text-slate-700 mb-1">
                  Full Name
                </label>
                <input
                  id="auth-name"
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Jordan Taylor"
                  className="w-full px-3 py-2.5 min-h-[42px] text-sm bg-slate-50 border border-slate-200 rounded-lg focus:outline-none focus:border-[#0B2545] focus:bg-white"
                />
              </div>
            )}

            <div>
              <label htmlFor="auth-email" className="block text-xs font-medium text-slate-700 mb-1">
                Email Address
              </label>
              <input
                id="auth-email"
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="you@example.com"
                className="w-full px-3 py-2.5 min-h-[42px] text-sm bg-slate-50 border border-slate-200 rounded-lg focus:outline-none focus:border-[#0B2545] focus:bg-white"
              />
            </div>

            <div>
              <label htmlFor="auth-password" className="block text-xs font-medium text-slate-700 mb-1">
                Password
              </label>
              <input
                id="auth-password"
                type="password"
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="••••••••"
                className="w-full px-3 py-2.5 min-h-[42px] text-sm bg-slate-50 border border-slate-200 rounded-lg focus:outline-none focus:border-[#0B2545] focus:bg-white"
              />
            </div>

            {error && (
              <p className="text-xs text-red-700 bg-red-50 border border-red-200 rounded-lg px-3 py-2">
                {error}
              </p>
            )}

            <button
              type="submit"
              className="w-full py-3 min-h-[44px] bg-[#0B2545] hover:bg-[#143A66] text-white text-sm font-semibold rounded-lg transition-colors cursor-pointer"
            >
              {mode === 'signin' ? 'Sign In' : 'Create Account'}
            </button>
          </form>
        )}
      </div>
    </div>
  );
}
