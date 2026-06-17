'use client';

import { useState, useRef, type FormEvent, type KeyboardEvent, type ClipboardEvent } from 'react';
import { useApp, useAuth } from '@/app/lib/store';
import { signUp, signIn } from '@/app/lib/api';

type AuthMode = 'login' | 'signup' | 'otp';

export default function AuthOverlay() {
  const { showAuthOverlay, setShowAuthOverlay, searchQuery, setSearchQuery } = useApp();
  const { login } = useAuth();

  const [mode, setMode] = useState<AuthMode>('login');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [username, setUsername] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const [otp, setOtp] = useState<string[]>(Array(6).fill(''));
  const otpRefs = useRef<(HTMLInputElement | null)[]>(Array(6).fill(null));

  if (!showAuthOverlay) return null;

  const handleClose = () => {
    console.log('[Jolly AI] 🔐 auth overlay — closing', { mode, hadPendingQuery: !!searchQuery });
    setShowAuthOverlay(false);
    setMode('login');
    setEmail('');
    setPassword('');
    setUsername('');
    setError('');
    setOtp(Array(6).fill(''));
    setSearchQuery('');
  };

  const handleAuthSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    const startTime = performance.now();

    try {
      if (mode === 'signup') {
        if (!username.trim()) {
          setError('Username is required');
          setLoading(false);
          return;
        }
        console.log('[Jolly AI] 🔐 signup — attempting', { username: username.trim(), email: email.trim() });
        const res = await signUp(username.trim(), email.trim(), password);
        console.log('[Jolly AI] 🔐 signup — API success, calling login', { userId: res.userId, email: res.email });
        login(res.token!, res.userId!, res.email!);
        handleClose();
      } else {
        console.log('[Jolly AI] 🔐 signin — attempting', { email: email.trim() });
        const res = await signIn(email.trim(), password);
        console.log('[Jolly AI] 🔐 signin — API success, calling login', { userId: res.userId, email: res.email });
        login(res.token!, res.userId!, res.email!);
        handleClose();
      }
    } catch (err: unknown) {
      const apiErr = err as { error?: string; message?: string };
      const errorMsg = apiErr?.error || apiErr?.message || 'An error occurred';
      console.error('[Jolly AI] ❌ auth — failed', { mode, error: errorMsg });
      setError(errorMsg);
    } finally {
      const elapsed = Math.round(performance.now() - startTime);
      console.log('[Jolly AI] ⏱ auth — completed in', { mode, elapsedMs: elapsed });
      setLoading(false);
    }
  };

  const handleOtpChange = (index: number, value: string) => {
    if (!/^\d*$/.test(value)) return;
    const newOtp = [...otp];
    newOtp[index] = value.slice(-1);
    setOtp(newOtp);
    if (value && index < 5) {
      otpRefs.current[index + 1]?.focus();
    }
  };

  const handleOtpKeyDown = (index: number, e: KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Backspace' && !otp[index] && index > 0) {
      otpRefs.current[index - 1]?.focus();
    }
  };

  const handleOtpPaste = (e: ClipboardEvent<HTMLInputElement>) => {
    e.preventDefault();
    const pasted = e.clipboardData.getData('text').replace(/\D/g, '').slice(0, 6);
    const newOtp = [...otp];
    for (let i = 0; i < pasted.length; i++) {
      newOtp[i] = pasted[i];
    }
    setOtp(newOtp);
    const nextIdx = Math.min(pasted.length, 5);
    otpRefs.current[nextIdx]?.focus();
  };

  const toggleMode = () => {
    setMode((m) => (m === 'login' ? 'signup' : 'login'));
    setError('');
    setOtp(Array(6).fill(''));
  };

  const handleOtpSubmit = () => {
    handleClose();
  };

  return (
    <div className="fixed inset-0 z-[300] flex items-center justify-center p-4">
      {/* Backdrop */}
      <div className="fixed inset-0 bg-black/60 animate-fade-in" onClick={handleClose} />

      {/* Modal */}
      <div className="relative bg-bg-primary rounded-xl border border-border-color shadow-xl max-w-[420px] w-full animate-slide-up overflow-hidden">
        {/* Close button */}
        <button
          onClick={handleClose}
          className="absolute top-4 right-4 w-8 h-8 flex items-center justify-center rounded-lg text-text-tertiary hover:text-text-primary hover:bg-bg-hover transition-colors z-10"
          aria-label="Close"
        >
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M18 6 6 18" />
            <path d="m6 6 12 12" />
          </svg>
        </button>

        {/* Logo & Title */}
        <div className="pt-8 pb-4 px-6 text-center">
          <div className="w-10 h-10 rounded-xl bg-accent-gold flex items-center justify-center mx-auto mb-3">
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#0d1117" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
              <path d="M12 2L2 7l10 5 10-5-10-5z" />
              <path d="M2 17l10 5 10-5" />
              <path d="M2 12l10 5 10-5" />
            </svg>
          </div>
          <h1 className="text-[1.4rem] font-bold text-text-primary">
            {mode === 'login' ? 'Welcome back' : 'Create your account'}
          </h1>
          <p className="text-sm text-text-secondary mt-1">
            {mode === 'login' ? 'Sign in to Jolly AI' : 'Start your free trial'}
          </p>
        </div>

        <div className="px-6 pb-6">
          {/* Social buttons */}
          <div className="space-y-2 mb-4">
            <button className="flex items-center justify-center gap-2.5 w-full h-11 rounded-[10px] border border-border-color text-sm font-medium text-text-primary hover:bg-bg-hover transition-colors">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <circle cx="12" cy="12" r="10" />
                <circle cx="12" cy="12" r="4" />
                <line x1="21.17" y1="8" x2="12" y2="8" />
                <line x1="3.95" y1="6.06" x2="8.54" y2="14" />
                <line x1="10.88" y1="21.94" x2="15.46" y2="14" />
              </svg>
              Continue with Google
            </button>
            <button className="flex items-center justify-center gap-2.5 w-full h-11 rounded-[10px] border border-border-color text-sm font-medium text-text-primary hover:bg-bg-hover transition-colors">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <rect x="4" y="4" width="16" height="16" rx="2" />
                <path d="M9 1v3" />
                <path d="M15 1v3" />
                <path d="M9 15V9h6" />
              </svg>
              Continue with Apple
            </button>
          </div>

          {/* Divider */}
          <div className="flex items-center gap-3 mb-4">
            <div className="flex-1 h-px bg-border-color" />
            <span className="text-xs text-text-quaternary">or</span>
            <div className="flex-1 h-px bg-border-color" />
          </div>

          {/* OTP Step */}
          {mode === 'otp' ? (
            <div>
              <p className="text-sm text-text-secondary mb-4 text-center">
                Enter the verification code sent to{' '}
                <strong className="text-text-primary">{email}</strong>
              </p>
              <div className="flex justify-center gap-2 mb-4">
                {otp.map((digit, i) => (
                  <input
                    key={i}
                    ref={(el) => {
                      otpRefs.current[i] = el;
                    }}
                    type="text"
                    inputMode="numeric"
                    autoComplete="one-time-code"
                    maxLength={1}
                    value={digit}
                    onChange={(e) => handleOtpChange(i, e.target.value)}
                    onKeyDown={(e) => handleOtpKeyDown(i, e)}
                    onPaste={i === 0 ? handleOtpPaste : undefined}
                    className="w-[44px] h-[50px] text-center text-lg font-semibold text-text-primary bg-bg-tertiary border border-border-color rounded-[10px] outline-none focus:border-border-focus focus:shadow-glow transition-all"
                  />
                ))}
              </div>
              <div className="bg-accent-gold-bg border border-accent-gold-light rounded-[10px] px-3 py-2 text-xs text-text-secondary mb-4">
                <span className="font-medium text-accent-gold">Debug:</span> OTP: 123456
              </div>
              <button
                type="button"
                onClick={handleOtpSubmit}
                className="w-full h-11 rounded-[10px] bg-accent-primary text-white text-sm font-medium hover:bg-accent-secondary transition-colors"
              >
                Verify &amp; Continue
              </button>
            </div>
          ) : (
            /* Auth Form */
            <form onSubmit={handleAuthSubmit} className="space-y-3">
              {mode === 'signup' && (
                <div>
                  <input
                    type="text"
                    placeholder="Username"
                    value={username}
                    onChange={(e) => setUsername(e.target.value)}
                    className="w-full h-11 px-3.5 rounded-[10px] bg-bg-tertiary border border-border-color text-sm text-text-primary placeholder:text-text-quaternary outline-none focus:border-border-focus focus:shadow-glow transition-all"
                  />
                </div>
              )}
              <div>
                <input
                  type="email"
                  placeholder="Email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full h-11 px-3.5 rounded-[10px] bg-bg-tertiary border border-border-color text-sm text-text-primary placeholder:text-text-quaternary outline-none focus:border-border-focus focus:shadow-glow transition-all"
                  required
                />
              </div>
              <div>
                <input
                  type="password"
                  placeholder="Password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="w-full h-11 px-3.5 rounded-[10px] bg-bg-tertiary border border-border-color text-sm text-text-primary placeholder:text-text-quaternary outline-none focus:border-border-focus focus:shadow-glow transition-all"
                  required
                />
              </div>

              {error && (
                <div className="text-sm text-error bg-red-50 dark:bg-red-900/20 px-3 py-2 rounded-[10px]">
                  {error}
                </div>
              )}

              {searchQuery && mode === 'login' && (
                <p className="text-xs text-text-tertiary text-center">
                  Sign in to ask: &ldquo;{searchQuery.slice(0, 60)}&rdquo;
                </p>
              )}

              <button
                type="submit"
                disabled={loading}
                className="w-full h-11 rounded-[10px] bg-accent-gold text-[#0d1117] text-sm font-semibold hover:brightness-110 transition-all disabled:opacity-50"
              >
                {loading ? 'Please wait...' : mode === 'login' ? 'Sign In' : 'Create Account'}
              </button>
            </form>
          )}

          {/* Toggle mode */}
          <p className="text-sm text-text-secondary text-center mt-4">
            {mode === 'login' ? "Don't have an account?" : 'Already have an account?'}{' '}
            <button
              onClick={toggleMode}
              className="text-accent-gold font-medium hover:underline"
            >
              {mode === 'login' ? 'Sign up' : 'Sign in'}
            </button>
          </p>
        </div>
      </div>
    </div>
  );
}
