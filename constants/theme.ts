/**
 * Below are the colors that are used in the app. The colors are defined in the light and dark mode.
 * There are many other ways to style your app. For example, [Nativewind](https://www.nativewind.dev/), [Tamagui](https://tamagui.dev/), [unistyles](https://reactnativeunistyles.vercel.app), etc.
 */

import { Platform } from 'react-native';

const tintColorLight = '#6366f1'; // Modern indigo
const tintColorDark = '#a855f7'; // Modern purple

export const Colors = {
  light: {
    text: '#1f2937',
    background: '#ffffff',
    backgroundSecondary: '#f8fafc',
    tint: tintColorLight,
    icon: '#6b7280',
    tabIconDefault: '#9ca3af',
    tabIconSelected: tintColorLight,
    // Game-specific colors
    success: '#10b981',
    error: '#ef4444',
    warning: '#f59e0b',
    accent: '#ec4899',
    surface: '#f1f5f9',
    border: '#e2e8f0',
  },
  dark: {
    text: '#f9fafb',
    background: '#0f172a',
    backgroundSecondary: '#1e293b',
    tint: tintColorDark,
    icon: '#94a3b8',
    tabIconDefault: '#64748b',
    tabIconSelected: tintColorDark,
    // Game-specific colors
    success: '#059669',
    error: '#dc2626',
    warning: '#d97706',
    accent: '#db2777',
    surface: '#334155',
    border: '#475569',
  },
};

export const Fonts = Platform.select({
  ios: {
    /** iOS `UIFontDescriptorSystemDesignDefault` */
    sans: 'system-ui',
    /** iOS `UIFontDescriptorSystemDesignSerif` */
    serif: 'ui-serif',
    /** iOS `UIFontDescriptorSystemDesignRounded` */
    rounded: 'ui-rounded',
    /** iOS `UIFontDescriptorSystemDesignMonospaced` */
    mono: 'ui-monospace',
  },
  default: {
    sans: 'normal',
    serif: 'serif',
    rounded: 'normal',
    mono: 'monospace',
  },
  web: {
    sans: "system-ui, -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Helvetica, Arial, sans-serif",
    serif: "Georgia, 'Times New Roman', serif",
    rounded: "'SF Pro Rounded', 'Hiragino Maru Gothic ProN', Meiryo, 'MS PGothic', sans-serif",
    mono: "SFMono-Regular, Menlo, Monaco, Consolas, 'Liberation Mono', 'Courier New', monospace",
  },
});

// Animation-friendly theme transitions
export const ThemeTransitions = {
  duration: 300,
  easing: 'ease-in-out',
} as const;

// Enhanced color palette with semantic colors
export const SemanticColors = {
  success: '#10b981',
  error: '#ef4444',
  warning: '#f59e0b',
  info: '#3b82f6',
  hint: '#8b5cf6',
} as const;

// Gradient definitions for modern UI
export const Gradients = {
  primary: ['#6366f1', '#8b5cf6'],
  success: ['#10b981', '#059669'],
  error: ['#ef4444', '#dc2626'],
  warning: ['#f59e0b', '#d97706'],
  accent: ['#ec4899', '#db2777'],
  surface: {
    light: ['#ffffff', '#f8fafc'],
    dark: ['#1e293b', '#0f172a'],
  },
} as const;

// Shadow presets for consistent elevation
export const Shadows = {
  small: {
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.05,
    shadowRadius: 2,
    elevation: 2,
  },
  medium: {
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 4,
  },
  large: {
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.15,
    shadowRadius: 16,
    elevation: 8,
  },
} as const;

// Accessibility-compliant color combinations
export const AccessibleColors = {
  light: {
    highContrast: {
      text: '#000000',
      background: '#FFFFFF',
    },
    mediumContrast: {
      text: '#333333',
      background: '#F5F5F5',
    },
  },
  dark: {
    highContrast: {
      text: '#FFFFFF',
      background: '#000000',
    },
    mediumContrast: {
      text: '#E0E0E0',
      background: '#121212',
    },
  },
} as const;
