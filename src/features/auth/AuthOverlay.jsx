import { useState } from 'react';
import { X } from 'lucide-react';
import { APP_CONFIG } from '../../config/appConfig.js';
import { IconButton } from '../../components/shared/IconButton.jsx';
import { Logo } from '../../components/shared/Logo.jsx';

export function AuthOverlay({ status, error, onSignIn, onSignUp, onClose }) {
  const [mode, setMode] = useState('signin');
  const isSubmitting = status === 'submitting';

  async function handleSignIn(event) {
    event.preventDefault();
    const form = new FormData(event.currentTarget);
    await onSignIn({
      email: String(form.get('email') || ''),
      password: String(form.get('password') || ''),
    });
  }

  async function handleSignUp(event) {
    event.preventDefault();
    const form = new FormData(event.currentTarget);
    await onSignUp({
      username: String(form.get('username') || ''),
      email: String(form.get('email') || ''),
      password: String(form.get('password') || ''),
    });
  }

  return (
    <div className="authOverlay">
      <div className="authModal">
        <IconButton className="authClose" onClick={onClose} label="Close auth">
          <X size={18} aria-hidden="true" />
        </IconButton>
        <Logo />

        {mode === 'signin' ? (
          <form className="authForm" onSubmit={handleSignIn}>
            <h2>Log in to Jolly AI</h2>
            <p>Sign in to query the legal retrieval service and manage document ingestion.</p>
             <button
              type="button"
              className="socialButton"
              onClick={() => {
                window.location.href = `${APP_CONFIG.apiBaseUrl}/auth/oauth2/google`;
              }}
            >
              Continue with Google
            </button>
            <button type="button" className="socialButton" disabled title="The backend does not expose social auth.">
              Continue with Apple
            </button>
            <div className="divider">or</div>
            <label>
              Email
              <input name="email" type="email" placeholder="you@example.com" autoComplete="email" required />
            </label>
            <label>
              Password
              <input name="password" type="password" placeholder="Enter your password" autoComplete="current-password" required />
            </label>
            {error ? <div className="inlineError">{formatAuthError(error)}</div> : null}
            <button className="primaryButton" disabled={isSubmitting}>
              {isSubmitting ? 'Logging in...' : 'Log in'}
            </button>
            <p className="authToggle">
              Need an account? <button type="button" onClick={() => setMode('signup')}>Sign up</button>
            </p>
          </form>
        ) : (
          <form className="authForm" onSubmit={handleSignUp}>
            <h2>Sign up for Jolly AI</h2>
            <p>Create an account using the legalAI authentication service.</p>
            <label>
              Username
              <input name="username" type="text" placeholder="Enter your username" required />
            </label>
            <label>
              Email
              <input name="email" type="email" placeholder="you@example.com" autoComplete="email" required />
            </label>
            <label>
              Password
              <input name="password" type="password" placeholder="Create a password" autoComplete="new-password" required />
            </label>
            {error ? <div className="inlineError">{formatAuthError(error)}</div> : null}
            <button className="primaryButton" disabled={isSubmitting}>
              {isSubmitting ? 'Creating account...' : 'Create account'}
            </button>
            <p className="authToggle">
              Already have an account? <button type="button" onClick={() => setMode('signin')}>Log in</button>
            </p>
          </form>
        )}
      </div>
    </div>
  );
}

function formatAuthError(error) {
  if (error?.payload?.error) return error.payload.error;
  if (typeof error?.payload === 'string') return error.payload;
  return 'Authentication failed. Please check your credentials.';
}
