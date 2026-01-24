import React, { createContext, useContext, useState, ReactNode } from 'react';
import { ThemeProvider, DefaultTheme, DarkTheme } from '@react-navigation/native';

type AppTheme = 'light' | 'dark';

type AppThemeContextType = {
  theme: AppTheme;
  toggleTheme: () => void;
  setTheme: (t: AppTheme) => void;
};

const AppThemeContext = createContext<AppThemeContextType>({
  theme: 'light',
  toggleTheme: () => {},
  setTheme: () => {},
});

export function AppThemeProvider({ children }: { children: ReactNode }) {
  const [theme, setTheme] = useState<AppTheme>('light');

  const toggleTheme = () => setTheme((t) => (t === 'light' ? 'dark' : 'light'));

  const navTheme = theme === 'dark' ? DarkTheme : DefaultTheme;

  return (
    <AppThemeContext.Provider value={{ theme, toggleTheme, setTheme }}>
      <ThemeProvider value={navTheme}>{children}</ThemeProvider>
    </AppThemeContext.Provider>
  );
}

export function useAppTheme() {
  return useContext(AppThemeContext);
}

export default AppThemeProvider;
