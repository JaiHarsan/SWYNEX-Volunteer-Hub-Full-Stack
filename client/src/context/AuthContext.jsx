import { createContext, useContext, useState } from 'react';
import { DEMO_ACCOUNTS } from '../data/mockData';
import { logoutUserApi } from '../services/api';

const AuthContext = createContext(null);

const STORAGE_KEY = 'volunteerhub_demo_user';

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      return saved ? JSON.parse(saved) : null;
    } catch {
      return null;
    }
  });

  const persistUser = (userData) => {
    setUser(userData);
    try {
      if (userData) {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(userData));
      } else {
        localStorage.removeItem(STORAGE_KEY);
      }
    } catch {
      // Ignore storage errors in restricted environments
    }
  };

  const loginWithDemoRole = (role) => {
    const matched = DEMO_ACCOUNTS.find((acc) => acc.role === role);
    if (!matched) {
      return { success: false, message: 'Demo account not found.' };
    }
    persistUser(matched);
    return { success: true, user: matched };
  };

  const loginWithEmail = (email, usersList = DEMO_ACCOUNTS) => {
    const normalized = email.trim().toLowerCase();
    const matched = usersList.find((acc) => acc.email.toLowerCase() === normalized);
    if (!matched) {
      return {
        success: false,
        message: 'No demonstration account matches that email. Use one of the demo role buttons or registered email.',
      };
    }
    if (!matched.isActive) {
      return {
        success: false,
        message: 'This account is currently suspended.',
      };
    }
    persistUser(matched);
    return { success: true, user: matched };
  };

  const registerDemoUser = (newUser) => {
    persistUser(newUser);
    return { success: true, user: newUser };
  };

  const setAuthenticatedUser = (apiUser, organization = null) => {
    const normalizedUser = {
      ...apiUser,
      ...(organization ? { organizationId: organization._id, organization } : {}),
    };
    persistUser(normalizedUser);
    return normalizedUser;
  };

  const updateCurrentUser = (updates) => {
    if (!user) return;
    persistUser({ ...user, ...updates });
  };

  const logout = async () => {
    try {
      await logoutUserApi();
    } catch {
      // Ignore network errors if logging out from offline demo mode
    } finally {
      persistUser(null);
    }
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        isAuthenticated: Boolean(user),
        loginWithDemoRole,
        loginWithEmail,
        registerDemoUser,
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
