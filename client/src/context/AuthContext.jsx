import { createContext, useCallback, useContext, useEffect, useState } from 'react';
import { fetchCurrentUser, logoutUser } from '../services/authService';

const AuthContext = createContext(null);

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [isLoading, setIsLoading] = useState(true);

  const setAuthenticatedUser = useCallback((apiUser, organization = null) => {
    if (!apiUser) {
      setUser(null);
      return null;
    }
    const normalizedUser = {
      ...apiUser,
      ...(organization ? { organizationId: organization._id, organization } : {}),
    };
    setUser(normalizedUser);
    return normalizedUser;
  }, []);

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
        } else {
          setUser(null);
        }
      } catch (err) {
        if (!active) return;
        const status = err?.response?.status;
        // Only clear an existing session on genuine 401/403; preserve state on transient network/cold-start errors
        if (status === 401 || status === 403) {
          setUser(null);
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
    };

    window.addEventListener('volunteerhub:unauthorized', handleUnauthorized);
    return () => {
      active = false;
      window.removeEventListener('volunteerhub:unauthorized', handleUnauthorized);
    };
  }, [setAuthenticatedUser]);

  const updateCurrentUser = (updates) => {
    if (!user) return;
    setUser({ ...user, ...updates });
  };

  const logout = async () => {
    try {
      await logoutUser();
    } catch {
      // Clear local session state even if network request fails
    } finally {
      setUser(null);
    }
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        isLoading,
        isAuthenticated: Boolean(user),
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
