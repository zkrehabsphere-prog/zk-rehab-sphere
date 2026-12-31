import React, { createContext, useContext, useState, useEffect, useRef } from 'react';
import { onAuthStateChanged, signInWithPopup, signInWithEmailAndPassword, signOut } from 'firebase/auth';
// @ts-ignore
import { auth, googleProvider } from '../firebase';
// @ts-ignore
import authAPI, { setSessionUser } from '../api/axios';

export interface User {
  _id: string;
  firebaseUid?: string;
  email: string;
  name: string;
  photo: string;
  role: 'admin' | 'expert' | 'patient';
  isActive: boolean;
  createdAt: string;
  phone?: string;
  address?: string;
}

interface AuthContextType {
  user: User | null;
  isLoading: boolean;
  isAuthenticated: boolean;
  isAdmin: boolean;
  isExpert: boolean;
  isPatient: boolean;
  hasRole: (...roles: string[]) => boolean;
  login: (email?: string, password?: string) => Promise<boolean>;
  logout: () => Promise<void>;
  updateProfile: (data: any) => Promise<User>;
  getDashboardPath: () => string;
  isLoginPending: boolean;
  authError: string | null;
  clearAuthError: () => void;
}

const formatAuthError = (err: unknown, mode: 'google' | 'email'): string => {
  const code = (err as { code?: string })?.code || '';
  const message = (err as { message?: string })?.message || '';
  const hostname = typeof window !== 'undefined' ? window.location.hostname : 'this domain';

  switch (code) {
    case 'auth/unauthorized-domain':
      return `Domain "${hostname}" is not authorized in Firebase. Add it in Firebase Console → Authentication → Settings → Authorized domains. (${code})`;
    case 'auth/operation-not-allowed':
      return `${mode === 'google' ? 'Google' : 'Email/Password'} sign-in is disabled in Firebase. Enable it in Firebase Console → Authentication → Sign-in method. (${code})`;
    case 'auth/popup-blocked':
      return `Sign-in popup was blocked by your browser. Allow popups for this site and try again. (${code})`;
    case 'auth/popup-closed-by-user':
      return `Google sign-in popup was closed before finishing. (${code})`;
    case 'auth/cancelled-popup-request':
      return `Another sign-in popup was opened. Close extra popups and try again. (${code})`;
    case 'auth/network-request-failed':
      return `Network error while connecting to Firebase. Check your internet connection and try again. (${code})`;
    case 'auth/invalid-credential':
    case 'auth/wrong-password':
    case 'auth/user-not-found':
    case 'auth/invalid-email':
      return `Invalid email or password. (${code})`;
    case 'permission-denied':
      return `Authenticated, but Firestore denied access to the user profile. Check Firestore security rules for the "users" collection. (${code})`;
    default: {
      if (code || message) {
        const detail = code && message && !message.includes(code) ? `${code}: ${message}` : code || message;
        return `${mode === 'google' ? 'Google sign-in failed' : 'Sign-in failed'}: ${detail}`;
      }
      return mode === 'google'
        ? 'Google sign-in was cancelled or failed. Verify Google Auth is enabled in Firebase.'
        : 'Invalid credentials. Please check your email and password.';
    }
  }
};

const AuthContext = createContext<AuthContextType | null>(null);

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [user, setUser] = useState<User | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [isLoginPending, setIsLoginPending] = useState(false);
  const [authError, setAuthError] = useState<string | null>(null);

  const clearAuthError = () => setAuthError(null);

  const userRef = useRef(user);
  useEffect(() => {
    userRef.current = user;
    setSessionUser(user);
  }, [user]);

  // Listen to Firebase Auth state for background persistence
  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, async (firebaseUser) => {
      try {
        if (firebaseUser) {
          const token = await firebaseUser.getIdToken(true);
          const res = await authAPI.verifyFirebase(token);
          setUser(res.data.user);
          setIsAuthenticated(true);
        } else {
          // If local admin session exists, don't clear it on null Firebase auth
          if (userRef.current && userRef.current._id === 'admin-local') {
            return;
          }
          setUser(null);
          setIsAuthenticated(false);
        }
      } catch (err) {
        console.error("Background auth sync failed:", err);
      } finally {
        setIsLoading(false);
      }
    });

    return () => unsubscribe();
  }, []);

  /**
   * Universal Login supporting Firebase Email/Password & Google Sign-In
   */
  const login = async (email?: string, password?: string): Promise<boolean> => {
    if (isLoginPending) return false;
    setIsLoginPending(true);
    setAuthError(null);

    // Support email/password admin flow via Firebase Auth
    if (email && password) {
      const normalizedEmail =
        email.trim().toLowerCase() === 'admin' ? 'zkrehabsphere@gmail.com' : email.trim();
      try {
        const credential = await signInWithEmailAndPassword(auth, normalizedEmail, password);
        const firebaseUser = credential.user;
        const token = await firebaseUser.getIdToken(true);
        const res = await authAPI.verifyFirebase(token);

        setUser(res.data.user);
        setIsAuthenticated(true);
        setIsLoginPending(false);
        return true;
      } catch (err) {
        console.warn('Firebase Email/Password authentication failed:', err);
        setAuthError(formatAuthError(err, 'email'));
      }
      setIsLoginPending(false);
      return false;
    }

    // Google Sign-in Popup Flow
    try {
      googleProvider?.setCustomParameters?.({ prompt: 'select_account' });
      const credential = await signInWithPopup(auth, googleProvider);
      const firebaseUser = credential.user;
      if (!firebaseUser) {
        throw new Error('Firebase login did not return a user object.');
      }

      const token = await firebaseUser.getIdToken(true);
      const res = await authAPI.verifyFirebase(token);
      const loggedInUser = res.data.user;

      setUser(loggedInUser);
      setIsAuthenticated(true);
      setIsLoginPending(false);
      return true;
    } catch (err) {
      console.error('Google login failed:', err);
      setAuthError(formatAuthError(err, 'google'));
      setIsLoginPending(false);
      return false;
    }
  };

  const logout = async (): Promise<void> => {
    try {
      await signOut(auth); // Sign out of Firebase
      await authAPI.logout(); // Clear backend cookie session if still used
    } catch (err) {
      console.error("Logout failed:", err);
    } finally {
      setUser(null);
      setIsAuthenticated(false);
      window.location.hash = '#home';
    }
  };

  const updateProfile = async (data: any): Promise<User> => {
    const res = await authAPI.updateProfile(data);
    setUser(res.data.user);
    return res.data.user;
  };

  // Helpers
  const isAdmin = user?.role === 'admin';
  const isExpert = user?.role === 'expert';
  const isPatient = user?.role === 'patient';
  const hasRole = (...roles: string[]) => roles.includes(user?.role || '');

  const getDashboardPath = (): string => {
    if (!user) return '/login';
    const paths: Record<string, string> = { admin: '/dashboard/admin', doctor: '/dashboard/doctor', patient: '/dashboard/patient' };
    return paths[user.role] || '/';
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        isLoading,
        isAuthenticated,
        isAdmin,
        isExpert,
        isPatient,
        hasRole,
        login,
        logout,
        updateProfile,
        getDashboardPath,
        isLoginPending,
        authError,
        clearAuthError,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = (): AuthContextType => {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error('useAuth must be used inside <AuthProvider>');
  return ctx;
};

export default AuthContext;
