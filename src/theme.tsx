import React, { createContext, useContext, useMemo, useState } from 'react';
import { ColorSchemeName, useColorScheme } from 'react-native';

type ThemeMode = 'system' | 'light' | 'dark';

type ThemeContextValue = {
  mode: ThemeMode;
  setMode: (m: ThemeMode) => void;
  colorScheme: 'light' | 'dark';
  colors: {
    background: string;
    card: string;
    text: string;
    label: string;
    primary: string;
    secondary: string;
    muted: string;
    inputBackground: string;
    inputText: string;
    border: string;
    buttonText: string;
    buttonSecondaryBackground: string;
    overlay: string;
  };
};

const ThemeContext = createContext<ThemeContextValue | undefined>(undefined);

export function ThemeProvider({ children }: { children: React.ReactNode }) {
  const system = useColorScheme();
  const [mode, setMode] = useState<ThemeMode>('system');

  const colorScheme: 'light' | 'dark' = useMemo(() => {
    const effective: ColorSchemeName = mode === 'system' ? system ?? 'light' : mode;
    return effective === 'dark' ? 'dark' : 'light';
  }, [mode, system]);

  const colors = useMemo(() => {
    if (colorScheme === 'dark') {
      return {
        background: '#0b1220',
        card: '#0f1724',
        text: '#E6EEF6',
        label: '#9AA7B2',
        primary: '#0EA5E9',
        secondary: '#1F2937',
        muted: '#9AA7B2',
        inputBackground: '#111827',
        inputText: '#F8FAFC',
        border: '#334155',
        buttonText: '#FFFFFF',
        buttonSecondaryBackground: '#1F2937',
        overlay: 'rgba(0, 0, 0, 0.22)',
      };
    }
    return {
      background: '#FFFFFF',
      card: '#FFFFFF',
      text: '#111827',
      label: '#6B7280',
      primary: '#007AFF',
      secondary: '#F4F4F4',
      muted: '#6B7280',
      inputBackground: '#F3F4F8',
      inputText: '#111827',
      border: '#D1D5DB',
      buttonText: '#FFFFFF',
      buttonSecondaryBackground: '#F4F4F4',
      overlay: 'rgba(0, 0, 0, 0.22)',
    };
  }, [colorScheme]);

  return (
    <ThemeContext.Provider value={{ mode, setMode, colorScheme, colors }}>
      {children}
    </ThemeContext.Provider>
  );
}

export function useTheme() {
  const ctx = useContext(ThemeContext);
  if (!ctx) throw new Error('useTheme must be used within ThemeProvider');
  return ctx;
}
