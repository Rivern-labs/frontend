import { useCallback, useState } from 'react';
import { APP_CONFIG } from '../config/appConfig.js';
import { jollyApi } from '../services/jollyApi.js';
import { readStorage, removeStorage, writeStorage } from '../utils/storage.js';

const initialSession = () => readStorage(APP_CONFIG.storageKeys.session, null);

export function useAuth(defaultUser) {
  const [session, setSession] = useState(initialSession);
  const [status, setStatus] = useState('idle');
  const [error, setError] = useState(null);

  const signIn = useCallback(async (credentials) => {
    setStatus('submitting');
    setError(null);

    try {
      const response = await jollyApi.signIn(credentials);
      const nextSession = {
        user: {
          ...defaultUser,
          email: response.email || credentials.email,
          name: response.email || defaultUser.name,
          userId: response.userId,
        },
        token: response.token,
        userId: response.userId,
        signedInAt: new Date().toISOString(),
      };
      writeStorage(APP_CONFIG.storageKeys.session, nextSession);
      setSession(nextSession);
      setStatus('idle');
      return nextSession;
    } catch (nextError) {
      setError(nextError);
      setStatus('idle');
      throw nextError;
    }
  }, [defaultUser]);

  const signUp = useCallback(async (credentials) => {
    setStatus('submitting');
    setError(null);

    try {
      const response = await jollyApi.signUp(credentials);
      const nextSession = {
        user: {
          ...defaultUser,
          email: response.email || credentials.email,
          name: credentials.username || response.email || credentials.email,
          userId: response.userId,
        },
        token: response.token,
        userId: response.userId,
        signedInAt: new Date().toISOString(),
      };
      writeStorage(APP_CONFIG.storageKeys.session, nextSession);
      setSession(nextSession);
      setStatus('idle');
      return nextSession;
    } catch (nextError) {
      setError(nextError);
      setStatus('idle');
      throw nextError;
    }
  }, [defaultUser]);

  const signOut = useCallback(() => {
    removeStorage(APP_CONFIG.storageKeys.session);
    setSession(null);
  }, []);

  return {
    session,
    user: session?.user || null,
    isAuthenticated: Boolean(session),
    status,
    error,
    signIn,
    signUp,
    signOut,
  };
}
