import { createContext, useCallback, useContext, useEffect, useState } from 'react';
import { DEMO_ACCOUNTS } from '../data/mockData';
import { fetchCurrentUser, logoutUser } from '../services/authService';

const AuthContext = createContext(null);

const DEMO_STORAGE_KEY = 'volunteerhub_demo_user';

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [isLoading, setIsLoading] = useState(true);

  const persistDemoUser = useCallback((userData) => {
    try {
      if (userData) {
        localStorage.setItem(DEMO_STORAGE_KEY, JSON.stringify(userData));
      } else {
        localStorage.removeItem(DEMO_STORAGE_KEY);
      }
    } catch {
      // Ignore storage errors
    }
  }, []);

  const setAuthenticatedUser = useCallback(
    (apiUser, organization = null) => {
      if (!apiUser) {
        setUser(null);
        return null;
      }
      persistDemoUser(null);
      const normalizedUser = {
        ...apiUser,
        isDemo: false,
        ...(organization ? { organizationId: organization._id, organization } : {}),
      };
      setUser(normalizedUser);
      return normalizedUser;
    },
    [persistDemoUser]
  );

  // Restore session from backend HttpOnly cookie on initial load / page refresh
  useEffect(() => {
    let active = true;

    const restoreSession = async () => {
      try {
        const res = await fetchCurrentUser();
        if (!active) return;
        const apiUser = res?.data?.user;
        const apiOrg = res?.data?.organization || null;
        if (apiUser) {
          setAuthenticatedUser(apiUser, apiOrg);
          return;
        }
      } catch {
        // No valid backend cookie; check if an explicit demo session exists
        try {
          const savedDemo = localStorage.getItem(DEMO_STORAGE_KEY);
          if (active && savedDemo) {
            setUser(JSON.parse(savedDemo));
            return;
          }
        } catch {
          // Ignore storage errors
        }
      } finally {
        if (active) {
          setIsLoading(false);
        }
      }
    };

    restoreSession();

    const handleUnauthorized = () => {
      setUser(null);
      persistDemoUser(null);
    };

    window.addEventListener('volunteerhub:unauthorized', handleUnauthorized);
    return () => {
      active = false;
      window.removeEventListener('volunteerhub:unauthorized', handleUnauthorized);
    };
  }, [persistDemoUser, setAuthenticatedUser]);

  const loginWithDemoRole = (role) => {
    const matched = DEMO_ACCOUNTS.find((acc) => acc.role === role);
    if (!matched) {
      return { success: false, message: 'Demo account not found.' };
    }
    const demoUser = { ...matched, isDemo: true };
    persistDemoUser(demoUser);
    setUser(demoUser);
    return { success: true, user: demoUser };
  };

  const updateCurrentUser = (updates) => {
    if (!user) return;
    const updated = { ...user, ...updates };
    if (user.isDemo) {
      persistDemoUser(updated);
    }
    setUser(updated);
  };

  const logout = async () => {
    try {
      await logoutUser();
    } catch {
      // Ignore network errors if logging out from offline demo mode
    } finally {
      persistDemoUser(null);
      setUser(null);
    }
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        isLoading,
        isAuthenticated: Boolean(user),
        loginWithDemoRole,
        setAuthenticatedUser,
        updateCurrentUser,
        logout,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const ctx = useContext(AuthContext);
  if (!ctx) {
    throw new Error('useAuth must be used within AuthProvider');
  }
  return ctx;
};
