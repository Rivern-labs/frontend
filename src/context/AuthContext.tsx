import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useState,
  type ReactNode,
} from 'react'
import type { AuthState } from '../lib/types'
import {
  clearAuth,
  loadAuth,
  saveAuth,
  setUnauthorizedHandler,
  signIn as apiSignIn,
  signUp as apiSignUp,
} from '../lib/api'

interface AuthCtx {
  auth: AuthState | null
  signIn: (email: string, password: string) => Promise<void>
  signUp: (username: string, email: string, password: string) => Promise<void>
  logout: () => void
}

const Ctx = createContext<AuthCtx | null>(null)

export function AuthProvider({ children }: { children: ReactNode }) {
  const [auth, setAuth] = useState<AuthState | null>(() => loadAuth())

  const logout = useCallback(() => {
    clearAuth()
    setAuth(null)
  }, [])

  // Wire the global 401 interceptor to hard-route back to sign-in.
  useEffect(() => {
    setUnauthorizedHandler(() => setAuth(null))
  }, [])

  const signIn = useCallback(async (email: string, password: string) => {
    const res = await apiSignIn(email, password)
    if (!res.token || !res.userId) throw new Error(res.error || 'Sign in failed')
    const state: AuthState = { token: res.token, userId: res.userId, email: res.email ?? email }
    saveAuth(state)
    setAuth(state)
  }, [])

  const signUp = useCallback(
    async (username: string, email: string, password: string) => {
      const res = await apiSignUp(username, email, password)
      if (!res.token || !res.userId) throw new Error(res.error || 'Sign up failed')
      const state: AuthState = { token: res.token, userId: res.userId, email: res.email ?? email }
      saveAuth(state)
      setAuth(state)
    },
    [],
  )

  return (
    <Ctx.Provider value={{ auth, signIn, signUp, logout }}>{children}</Ctx.Provider>
  )
}

export function useAuth() {
  const ctx = useContext(Ctx)
  if (!ctx) throw new Error('useAuth must be used within AuthProvider')
  return ctx
}
