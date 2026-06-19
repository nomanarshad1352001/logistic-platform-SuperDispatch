import React, { createContext, useContext, useState } from 'react';

export type Theme = 'light' | 'dark' | 'system';
export type ColorScheme = 'blue' | 'emerald' | 'purple' | 'amber' | 'rose' | 'cyan' | 'indigo' | 'violet';

interface ThemeContextType {
  theme: Theme;
  colorScheme: ColorScheme;
  setTheme: (theme: Theme) => void;
  setColorScheme: (scheme: ColorScheme) => void;
  isDark: boolean;
}

const ThemeContext = createContext<ThemeContextType | undefined>(undefined);

const colorSchemes = {
  blue: {
    primary: '#3b82f6',
    primaryLight: '#dbeafe',
    primaryDark: '#1e40af',
    accent: '#06b6d4',
  },
  emerald: {
    primary: '#10b981',
    primaryLight: '#d1fae5',
    primaryDark: '#065f46',
    accent: '#8b5cf6',
  },
  purple: {
    primary: '#a855f7',
    primaryLight: '#f3e8ff',
    primaryDark: '#6b21a8',
    accent: '#06b6d4',
  },
  amber: {
    primary: '#f59e0b',
    primaryLight: '#fef3c7',
    primaryDark: '#92400e',
    accent: '#3b82f6',
  },
  rose: {
    primary: '#f43f5e',
    primaryLight: '#ffe4e6',
    primaryDark: '#831843',
    accent: '#06b6d4',
  },
  cyan: {
    primary: '#06b6d4',
    primaryLight: '#cffafe',
    primaryDark: '#164e63',
    accent: '#f59e0b',
  },
  indigo: {
    primary: '#4f46e5',
    primaryLight: '#e0e7ff',
    primaryDark: '#312e81',
    accent: '#10b981',
  },
  violet: {
    primary: '#7c3aed',
    primaryLight: '#ede9fe',
    primaryDark: '#4c1d95',
    accent: '#06b6d4',
  },
};

export function ThemeProvider({ children }: { children: React.ReactNode }) {
  const [theme, setTheme] = useState<Theme>(() => {
    const saved = localStorage.getItem('theme') as Theme;
    return saved || 'light';
  });

  const [colorScheme, setColorScheme] = useState<ColorScheme>(() => {
    const saved = localStorage.getItem('colorScheme') as ColorScheme;
    return saved || 'blue';
  });

  const isDark = theme === 'dark' || (theme === 'system' && window.matchMedia('(prefers-color-scheme: dark)').matches);

  const handleThemeChange = (newTheme: Theme) => {
    setTheme(newTheme);
    localStorage.setItem('theme', newTheme);
  };

  const handleColorSchemeChange = (newScheme: ColorScheme) => {
    setColorScheme(newScheme);
    localStorage.setItem('colorScheme', newScheme);
  };

  return (
    <ThemeContext.Provider
      value={{
        theme,
        colorScheme,
        setTheme: handleThemeChange,
        setColorScheme: handleColorSchemeChange,
        isDark,
      }}
    >
      {children}
    </ThemeContext.Provider>
  );
}

export function useTheme() {
  const context = useContext(ThemeContext);
  if (!context) {
    throw new Error('useTheme must be used within ThemeProvider');
  }
  return context;
}

export { colorSchemes };
