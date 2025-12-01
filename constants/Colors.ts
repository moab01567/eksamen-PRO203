export interface ThemeColors {
  background: string;
  foreground: string;
  card: string;
  cardForeground: string;
  popover: string;
  popoverForeground: string;
  primary: string;
  primaryForeground: string;
  secondary: string;
  secondaryForeground: string;
  muted: string;
  mutedForeground: string;
  accent: string;
  accentForeground: string;
  destructive: string;
  destructiveForeground: string;
  border: string;
  input: string;
  inputBackground: string;
  ring: string;
  // Status colors
  success: string;
  warning: string;
  info: string;
  // Event colors (for calendar)
  pink: { [key: string]: string };
  blue: { [key: string]: string };
  amber: { [key: string]: string };
  green: { [key: string]: string };
}

export const lightTheme: ThemeColors = {
  // Base
  background: '#fafafa',
  foreground: '#0a0a0a',

  // Card
  card: '#fff',
  cardForeground: '#0a0a0a',

  // Popover
  popover: '#fff',
  popoverForeground: '#0a0a0a',

  // Primary
  primary: '#6366f1',           // Indigo-500
  primaryForeground: '#fff',

  // Secondary
  secondary: '#f0f1ff',         // Light indigo
  secondaryForeground: '#4f46e5', // Indigo-600

  // Muted
  muted: '#f1f5f9',             // Slate-100
  mutedForeground: '#64748b',   // Slate-500

  // Accent
  accent: '#f0f1ff',
  accentForeground: '#4f46e5',

  // Destructive
  destructive: '#ef4444',       // Red-500
  destructiveForeground: '#fff',

  // Border & Input
  border: 'rgba(0, 0, 0, 0.08)',
  input: 'transparent',
  inputBackground: '#fff',

  // Ring
  ring: '#6366f1',

  // Status colors
  success: '#22c55e',           // Green-500
  warning: '#f59e0b',           // Amber-500
  info: '#3b82f6',              // Blue-500

  // Event colors (for calendar)
  pink: {
    50: '#fdf2f8',
    100: '#fce7f3',
    200: '#fbcfe8',
    600: '#db2777',
    700: '#be185d',
  },
  blue: {
    50: '#eff6ff',
    100: '#dbeafe',
    200: '#bfdbfe',
    600: '#2563eb',
    700: '#1d4ed8',
  },
  amber: {
    50: '#fffbeb',
    100: '#fef3c7',
    200: '#fde68a',
    600: '#d97706',
    700: '#b45309',
  },
  green: {
    50: '#f0fdf4',
    100: '#dcfce7',
    200: '#bbf7d0',
    600: '#16a34a',
    700: '#15803d',
  },
};

export const darkTheme: ThemeColors = {
  // Base
  background: '#0f172a',        // Slate-900
  foreground: '#f1f5f9',        // Slate-100

  // Card
  card: '#1e293b',              // Slate-800
  cardForeground: '#f1f5f9',

  // Popover
  popover: '#1e293b',
  popoverForeground: '#f1f5f9',

  // Primary
  primary: '#818cf8',           // Indigo-400
  primaryForeground: '#fff',

  // Secondary
  secondary: '#1e293b',         // Slate-800
  secondaryForeground: '#a5b4fc', // Indigo-300

  // Muted
  muted: '#1e293b',
  mutedForeground: '#94a3b8',   // Slate-400

  // Accent
  accent: '#1e293b',
  accentForeground: '#a5b4fc',

  // Destructive
  destructive: '#ef4444',
  destructiveForeground: '#fff',

  // Border & Input
  border: 'rgba(255, 255, 255, 0.1)',
  input: 'rgba(255, 255, 255, 0.05)',
  inputBackground: '#1e293b',

  // Ring
  ring: '#818cf8',

  // Status colors
  success: '#22c55e',
  warning: '#f59e0b',
  info: '#3b82f6',

  // Event colors (for calendar - darker variants)
  pink: {
    950: '#500724',
    900: '#831843',
    400: '#f472b6',
    300: '#f9a8d4',
  },
  blue: {
    950: '#172554',
    900: '#1e3a8a',
    400: '#60a5fa',
    300: '#93c5fd',
  },
  amber: {
    950: '#451a03',
    900: '#78350f',
    400: '#fbbf24',
    300: '#fcd34d',
  },
  green: {
    950: '#052e16',
    900: '#14532d',
    400: '#4ade80',
    300: '#86efac',
  },
};
