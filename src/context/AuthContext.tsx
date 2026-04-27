import React, { createContext, useContext, useEffect, useState } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';
import mockUsers from '../data/users.json';

type User = {
  name: string;
  email: string;
  password: string;
};

type AuthContextType = {
  user: User | null;
  login: (email: string, password: string) => Promise<void>;
  signup: (name: string, email: string, password: string) => Promise<void>;
  logout: () => Promise<void>;
};

const AuthContext = createContext<AuthContextType>({} as AuthContextType);

export const AuthProvider = ({ children }: { children: React.ReactNode }) => {
  const [user, setUser] = useState<User | null>(null);
  const [users, setUsers] = useState<User[]>([]);

  useEffect(() => {
    init();
  }, []);

  const init = async () => {
    await loadUsers();
    await loadCurrentUser();
  };

  // 🔹 Load all users (JSON + AsyncStorage)
  const loadUsers = async () => {
    try {
      const stored = await AsyncStorage.getItem('users');
      const parsed = stored ? JSON.parse(stored) : [];

      setUsers([...mockUsers, ...parsed]);
    } catch (error) {
      console.log('Error loading users:', error);
    }
  };

  // 🔹 Load logged-in user
  const loadCurrentUser = async () => {
    try {
      const stored = await AsyncStorage.getItem('currentUser');
      if (stored) setUser(JSON.parse(stored));
    } catch (error) {
      console.log('Error loading current user:', error);
    }
  };

  // 🔹 Login
  const login = async (email: string, password: string) => {
    const found = users.find(
      (u) => u.email === email && u.password === password,
    );

    if (!found) {
      throw new Error('Invalid email or password');
    }

    setUser(found);
    await AsyncStorage.setItem('currentUser', JSON.stringify(found));
  };

  // 🔹 Signup
  const signup = async (name: string, email: string, password: string) => {
    const exists = users.find((u) => u.email === email);

    if (exists) {
      throw new Error('Email already registered');
    }

    const newUser: User = { name, email, password };

    try {
      const stored = await AsyncStorage.getItem('users');
      const parsed = stored ? JSON.parse(stored) : [];

      const updatedUsers = [...parsed, newUser];

      await AsyncStorage.setItem('users', JSON.stringify(updatedUsers));

      // update local state
      setUsers((prev) => [...prev, newUser]);
      setUser(newUser);

      await AsyncStorage.setItem('currentUser', JSON.stringify(newUser));
    } catch (error) {
      console.log('Error saving user:', error);
    }
  };

  // 🔹 Logout
  const logout = async () => {
    setUser(null);
    await AsyncStorage.removeItem('currentUser');
  };

  return (
    <AuthContext.Provider value={{ user, login, signup, logout }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => useContext(AuthContext);
