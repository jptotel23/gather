import React, { createContext, useContext, useState, useCallback, useEffect } from 'react';
import { useColorScheme } from 'react-native';

const darkColors = {
  bg: '#0A0A0B', card: '#141416', border: '#1F1F23',
  text: '#FAFAFA', textSecondary: '#A1A1AA', textTertiary: '#52525B',
  primary: '#7C3AED', primaryLight: '#A855F7', primaryDark: '#6D28D9',
  success: '#10B981', warning: '#F59E0B', destructive: '#EF4444',
  successBg: 'rgba(16,185,129,0.1)', warningBg: 'rgba(245,158,11,0.1)', destructiveBg: 'rgba(239,68,68,0.1)',
};

const lightColors = {
  bg: '#FAFAFA', card: '#FFFFFF', border: '#E4E4E7',
  text: '#18181B', textSecondary: '#71717A', textTertiary: '#A1A1AA',
  primary: '#7C3AED', primaryLight: '#A855F7', primaryDark: '#6D28D9',
  success: '#059669', warning: '#D97706', destructive: '#DC2626',
  successBg: 'rgba(5,150,105,0.1)', warningBg: 'rgba(217,119,6,0.1)', destructiveBg: 'rgba(220,38,38,0.1)',
};

const spacing = { xs: 4, sm: 8, md: 12, lg: 16, xl: 20, xxl: 24, xxxl: 32, huge: 48, massive: 64 };
const radius = { xs: 6, sm: 8, md: 12, lg: 16, xl: 24, full: 9999 };
const typography = { h1: 30, h2: 24, h3: 20, h4: 18, body: 16, bodySmall: 14, caption: 12, tiny: 10 };

const tokens = { spacing, radius, typography };

export interface ThemeColors {
  bg: string; card: string; border: string;
  text: string; textSecondary: string; textTertiary: string;
  primary: string; primaryLight: string; primaryDark: string;
  success: string; warning: string; destructive: string;
  successBg: string; warningBg: string; destructiveBg: string;
}

export interface Theme {
  isDark: boolean;
  colors: ThemeColors;
  spacing: typeof spacing;
  radius: typeof radius;
  typography: typeof typography;
}

const ThemeContext = createContext<Theme>({
  isDark: true,
  colors: darkColors,
  ...tokens,
});

export function useTheme(): Theme {
  return useContext(ThemeContext);
}

export function ThemeProvider({ children }: { children: React.ReactNode }) {
  const systemScheme = useColorScheme();
  const [isDark, setIsDark] = useState(systemScheme === 'dark');

  useEffect(() => {
    setIsDark(systemScheme === 'dark');
  }, [systemScheme]);

  const value: Theme = {
    isDark,
    colors: isDark ? darkColors : lightColors,
    ...tokens,
  };

  return (
    <ThemeContext.Provider value={value}>
      {children}
    </ThemeContext.Provider>
  );
}
