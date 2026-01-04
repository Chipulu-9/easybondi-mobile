import React, { createContext, useContext, useMemo } from 'react';
import { useColorScheme } from 'react-native';
import { Colors, Fonts } from '../constants/theme';

const ThemeContext = createContext({
  colors: Colors.light,
  fonts: Fonts,
  colorScheme: 'light',
});

export function ThemeProvider({ children }: { children: React.ReactNode }) {
  const colorScheme = useColorScheme() || 'light';
  const value = useMemo(() => ({
    colors: Colors[colorScheme] || Colors.light,
    fonts: Fonts,
    colorScheme,
  }), [colorScheme]);
  return <ThemeContext.Provider value={value}>{children}</ThemeContext.Provider>;
}

export function useTheme() {
  return useContext(ThemeContext);
}
