import { useState, useEffect } from 'react';
import { useColorScheme } from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { lightTheme, darkTheme, ThemeColors } from '../constants/Colors';

const THEME_STORAGE_KEY = '@barnehage/theme';

export type ThemePreference = 'light' | 'dark' | 'system';

export interface UseThemeReturn {
  theme: ThemeColors;
  isDark: boolean;
  toggleTheme: () => Promise<void>;
  setThemePreference: (preference: ThemePreference) => Promise<void>;
  themePreference: ThemePreference;
}

export const useTheme = (): UseThemeReturn => {
  const systemColorScheme = useColorScheme();
  const [themePreference, setThemePreferenceState] = useState<ThemePreference>('system');
  const [isLoading, setIsLoading] = useState(true);

  // Load theme preference from AsyncStorage on mount
  useEffect(() => {
    loadThemePreference();
  }, []);

  const loadThemePreference = async () => {
    try {
      const stored = await AsyncStorage.getItem(THEME_STORAGE_KEY);
      if (stored && (stored === 'light' || stored === 'dark' || stored === 'system')) {
        setThemePreferenceState(stored as ThemePreference);
      }
    } catch (error) {
      console.warn('Failed to load theme preference:', error);
    } finally {
      setIsLoading(false);
    }
  };

  const setThemePreference = async (preference: ThemePreference) => {
    try {
      setThemePreferenceState(preference);
      await AsyncStorage.setItem(THEME_STORAGE_KEY, preference);
    } catch (error) {
      console.warn('Failed to save theme preference:', error);
    }
  };

  const toggleTheme = async () => {
    const newTheme: ThemePreference = isDark ? 'light' : 'dark';
    await setThemePreference(newTheme);
  };

  // Determine if dark mode should be active
  const isDark =
    themePreference === 'system'
      ? systemColorScheme === 'dark'
      : themePreference === 'dark';

  // Select theme based on isDark
  const theme = isDark ? darkTheme : lightTheme;

  return {
    theme,
    isDark,
    toggleTheme,
    setThemePreference,
    themePreference,
  };
};
