import React, { createContext, useState, useContext, useEffect } from 'react';
import { supabase } from '../lib/supabase';

const AppContext = createContext();

export const AppProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [darkMode, setDarkMode] = useState(false);
  const [iniciando, setIniciando] = useState(true);

  useEffect(() => {
    // Revisar si ya hay sesion guardada al abrir la app
    supabase.auth.getSession().then(({ data: { session } }) => {
      setUser(session?.user ?? null);
      setIniciando(false);
    });

    // Escuchar cambios de sesion (login, logout, refresh)
    const { data: { subscription } } = supabase.auth.onAuthStateChange((_event, session) => {
      setUser(session?.user ?? null);
    });

    return () => subscription.unsubscribe();
  }, []);

  const login = (userData) => setUser(userData);
  const logout = () => setUser(null);
  const toggleDarkMode = () => setDarkMode(prev => !prev);

  if (iniciando) return null;

  return (
    <AppContext.Provider value={{ user, login, logout, darkMode, toggleDarkMode }}>
      {children}
    </AppContext.Provider>
  );
};

export const useApp = () => useContext(AppContext);
