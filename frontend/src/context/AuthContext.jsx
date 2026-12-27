import { createContext, useState, useEffect } from 'react';

export const AuthContext = createContext();

const USERS_KEY = 'mr_designer_users';
const CURRENT_USER_KEY = 'mr_designer_current_user';

// Seed a default admin account so the admin dashboard is always accessible
const DEFAULT_ADMIN = { name: 'Admin', email: 'admin@mrdesigner.com', password: 'admin123', role: 'admin' };

const getSavedUsers = () => {
  try {
    const raw = localStorage.getItem(USERS_KEY);
    const users = raw ? JSON.parse(raw) : [];
    // Ensure admin always exists
    if (!users.find(u => u.email === DEFAULT_ADMIN.email)) {
      users.push(DEFAULT_ADMIN);
      localStorage.setItem(USERS_KEY, JSON.stringify(users));
    }
    return users;
  } catch {
    localStorage.setItem(USERS_KEY, JSON.stringify([DEFAULT_ADMIN]));
    return [DEFAULT_ADMIN];
  }
};

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  // On mount — restore session from localStorage
  useEffect(() => {
    try {
      const saved = localStorage.getItem(CURRENT_USER_KEY);
      if (saved) setUser(JSON.parse(saved));
    } catch {
      localStorage.removeItem(CURRENT_USER_KEY);
    }
    setLoading(false);
  }, []);

  const login = (email, password) => {
    const users = getSavedUsers();
    const found = users.find(u => u.email === email && u.password === password);
    if (!found) return { success: false, message: 'Invalid email or password' };

    const userData = { name: found.name, email: found.email, role: found.role || 'user' };
    setUser(userData);
    localStorage.setItem(CURRENT_USER_KEY, JSON.stringify(userData));
    return { success: true };
  };

  const register = (name, email, password) => {
    const users = getSavedUsers();
    if (users.find(u => u.email === email)) {
      return { success: false, message: 'Email already registered' };
    }
    const newUser = { name, email, password, role: 'user' };
    users.push(newUser);
    localStorage.setItem(USERS_KEY, JSON.stringify(users));

    const userData = { name, email, role: 'user' };
    setUser(userData);
    localStorage.setItem(CURRENT_USER_KEY, JSON.stringify(userData));
    return { success: true };
  };

  const logout = () => {
    setUser(null);
    localStorage.removeItem(CURRENT_USER_KEY);
  };

  return (
    <AuthContext.Provider value={{ user, loading, login, register, logout }}>
      {children}
    </AuthContext.Provider>
  );
};
