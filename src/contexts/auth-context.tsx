import { createContext, useContext, useEffect, useState, type ReactNode } from 'react';
import { getSession, login, logout } from '../services/auth-service';
import type { Credentials, User } from '../types/auth';

type AuthState = {
  user: User | null | undefined;
  loadError: string;
  reloadSession: () => void;
  signIn: (credentials: Credentials) => Promise<void>;
  signOut: () => Promise<void>;
};

const AuthContext = createContext<AuthState | null>(null);

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null | undefined>();
  const [attempt, setAttempt] = useState(0);
  const [loadError, setLoadError] = useState('');

  useEffect(() => {
    const controller = new AbortController();
    getSession(controller.signal)
      .then(({ user }) => { if (!controller.signal.aborted) setUser(user); })
      .catch((error: Error) => { if (!controller.signal.aborted) setLoadError(error.message); });
    return () => controller.abort();
  }, [attempt]);

  function reloadSession() {
    setLoadError('');
    setAttempt((value) => value + 1);
  }

  async function signIn(credentials: Credentials) {
    const { user } = await login(credentials);
    setUser(user);
  }

  async function signOut() {
    await logout();
    setUser(null);
  }

  return (
    <AuthContext.Provider value={{ user, loadError, reloadSession, signIn, signOut }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const auth = useContext(AuthContext);
  if (!auth) throw new Error('useAuth must be used within AuthProvider.');
  return auth;
}
