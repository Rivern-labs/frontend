import { useState, type FormEvent } from 'react'
import { useAuth } from '../context/AuthContext'
import { DEMO_CREDENTIALS, googleOAuthUrl } from '../lib/api'
import ThemeToggle from './ThemeToggle'

const DEV_MOCK = import.meta.env.VITE_DEV_MOCK === 'true'

export default function Login() {
  const { signIn, signUp } = useAuth()
  const [mode, setMode] = useState<'signin' | 'signup'>('signin')
  const [username, setUsername] = useState('')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState<string | null>(null)
  const [busy, setBusy] = useState(false)

  async function onSubmit(e: FormEvent) {
    e.preventDefault()
    setError(null)
    setBusy(true)
    try {
      if (mode === 'signin') await signIn(email, password)
      else await signUp(username, email, password)
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Something went wrong')
    } finally {
      setBusy(false)
    }
  }

  return (
    <div className="relative flex h-full w-full items-center justify-center bg-canvas px-6 dark:bg-canvas-d">
      <div className="absolute right-5 top-5">
        <ThemeToggle compact />
      </div>

      <div className="w-full max-w-[380px]">
        <div className="mb-8 text-center">
          <h1 className="font-serif text-[40px] font-medium leading-none tracking-[-0.01em] text-ink dark:text-ink-d">
            Jolly
          </h1>
          <p className="mt-3 text-[13.5px] text-muted dark:text-muted-d">
            {mode === 'signin'
              ? 'Sign in to your workspace'
              : 'Create your workspace account'}
          </p>
        </div>

        {DEV_MOCK && mode === 'signin' && (
          <button
            type="button"
            onClick={() => {
              setEmail(DEMO_CREDENTIALS.email)
              setPassword(DEMO_CREDENTIALS.password)
            }}
            className="mb-3 flex w-full items-center justify-between rounded-xl border border-dashed border-hair bg-card px-3.5 py-2.5 text-left transition-colors hover:bg-black/[0.02] dark:border-hair-d dark:bg-[#141414] dark:hover:bg-[#1c1c1c]"
          >
            <span className="text-[12px] text-muted dark:text-muted-d">
              Demo login &nbsp;·&nbsp;{' '}
              <span className="font-medium text-ink dark:text-ink-d">
                {DEMO_CREDENTIALS.email}
              </span>{' '}
              /{' '}
              <span className="font-medium text-ink dark:text-ink-d">
                {DEMO_CREDENTIALS.password}
              </span>
            </span>
            <span className="ml-2 shrink-0 text-[11px] font-medium text-blue-600 dark:text-blue-400">
              Fill
            </span>
          </button>
        )}

        <form
          onSubmit={onSubmit}
          className="rounded-2xl border border-hair bg-white p-5 shadow-[0_1px_2px_rgba(0,0,0,0.04)] dark:border-hair-d dark:bg-[#1B1B1B]"
        >
          {mode === 'signup' && (
            <Field
              label="Username"
              value={username}
              onChange={setUsername}
              type="text"
              autoComplete="username"
              placeholder="Asha"
            />
          )}
          <Field
            label="Email"
            value={email}
            onChange={setEmail}
            type="email"
            autoComplete="email"
            placeholder="you@example.com"
          />
          <Field
            label="Password"
            value={password}
            onChange={setPassword}
            type="password"
            autoComplete={mode === 'signin' ? 'current-password' : 'new-password'}
            placeholder="••••••••"
          />

          {error && (
            <div className="mb-3 rounded-lg border border-red-200 bg-red-50 px-3 py-2 text-[12.5px] text-red-600 dark:border-red-900/50 dark:bg-red-950/30 dark:text-red-400">
              {error}
            </div>
          )}

          <button
            type="submit"
            disabled={busy}
            className="w-full rounded-lg bg-ink py-[10px] text-[13.5px] font-medium text-white transition-opacity hover:opacity-90 disabled:opacity-60 dark:bg-white dark:text-ink"
          >
            {busy ? 'Please wait…' : mode === 'signin' ? 'Sign in' : 'Create account'}
          </button>

          <div className="my-4 flex items-center gap-3">
            <div className="h-px flex-1 bg-hair dark:bg-hair-d" />
            <span className="text-[11px] uppercase tracking-wide text-faint dark:text-muted-d">
              or
            </span>
            <div className="h-px flex-1 bg-hair dark:bg-hair-d" />
          </div>

          <a
            href={googleOAuthUrl()}
            className="flex w-full items-center justify-center gap-2 rounded-lg border border-hair bg-white py-[9px] text-[13px] font-medium text-ink transition-colors hover:bg-black/[0.02] dark:border-hair-d dark:bg-[#242424] dark:text-ink-d dark:hover:bg-[#2A2A2A]"
          >
            <GoogleG />
            Continue with Google
          </a>
        </form>

        <p className="mt-5 text-center text-[13px] text-muted dark:text-muted-d">
          {mode === 'signin' ? "Don't have an account?" : 'Already have an account?'}{' '}
          <button
            onClick={() => {
              setMode(mode === 'signin' ? 'signup' : 'signin')
              setError(null)
            }}
            className="font-medium text-ink underline-offset-2 hover:underline dark:text-ink-d"
          >
            {mode === 'signin' ? 'Sign up' : 'Sign in'}
          </button>
        </p>
      </div>
    </div>
  )
}

function Field({
  label,
  value,
  onChange,
  type,
  autoComplete,
  placeholder,
}: {
  label: string
  value: string
  onChange: (v: string) => void
  type: string
  autoComplete: string
  placeholder: string
}) {
  return (
    <label className="mb-3 block">
      <span className="mb-1.5 block text-[12px] font-medium text-muted dark:text-muted-d">
        {label}
      </span>
      <input
        value={value}
        onChange={(e) => onChange(e.target.value)}
        type={type}
        autoComplete={autoComplete}
        placeholder={placeholder}
        required
        className="w-full rounded-lg border border-hair bg-canvas px-3 py-[9px] text-[13.5px] text-ink outline-none transition-colors placeholder:text-faint focus:border-ink/30 dark:border-hair-d dark:bg-[#141414] dark:text-ink-d dark:placeholder:text-muted-d dark:focus:border-white/30"
      />
    </label>
  )
}

function GoogleG() {
  return (
    <svg width="15" height="15" viewBox="0 0 48 48">
      <path fill="#EA4335" d="M24 9.5c3.5 0 6.6 1.2 9 3.6l6.7-6.7C35.6 2.4 30.1 0 24 0 14.6 0 6.4 5.4 2.6 13.2l7.8 6.1C12.2 13.2 17.6 9.5 24 9.5z" />
      <path fill="#4285F4" d="M46.1 24.5c0-1.6-.1-3.1-.4-4.5H24v9h12.4c-.5 2.9-2.1 5.3-4.6 7l7.1 5.5c4.2-3.9 6.6-9.6 6.6-16.5z" />
      <path fill="#FBBC05" d="M10.4 28.3c-.5-1.5-.8-3.1-.8-4.8s.3-3.3.8-4.8l-7.8-6.1C.9 16 0 19.9 0 24s.9 8 2.6 11.4l7.8-6.1z" />
      <path fill="#34A853" d="M24 48c6.1 0 11.3-2 15-5.5l-7.1-5.5c-2 1.3-4.6 2.1-7.9 2.1-6.4 0-11.8-3.7-13.6-9.8l-7.8 6.1C6.4 42.6 14.6 48 24 48z" />
    </svg>
  )
}
