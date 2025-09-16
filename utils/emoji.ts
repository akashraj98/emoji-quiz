import { Platform } from 'react-native';

/**
 * Cross-platform emoji utilities for consistent rendering
 */

/**
 * Emoji fallback mappings for better cross-platform compatibility
 */
const EMOJI_FALLBACKS: Record<string, string> = {
  // Common emojis that might render differently
  '🎬': '🎬', // Movie camera
  '🎵': '🎵', // Musical note
  '💭': '💭', // Thought bubble
  '🏆': '🏆', // Trophy
  '⭐': '⭐', // Star
  '❤️': '❤️', // Red heart
  '👍': '👍', // Thumbs up
  '🎯': '🎯', // Direct hit
  '🔥': '🔥', // Fire
  '💡': '💡', // Light bulb
};

/**
 * Normalize emoji for consistent cross-platform display
 */
export const normalizeEmoji = (emoji: string): string => {
  // Remove variation selectors that might cause inconsistencies
  const normalized = emoji.replace(/[\uFE00-\uFE0F]/g, '');
  
  // Apply platform-specific fallbacks if needed
  return EMOJI_FALLBACKS[normalized] || normalized;
};

/**
 * Validate that an emoji will render properly on the current platform
 */
export const isEmojiSupported = (emoji: string): boolean => {
  // This is a simplified check - in a real implementation, you might
  // use a more sophisticated emoji support detection
  const normalizedEmoji = normalizeEmoji(emoji);
  
  // Basic check for emoji range
  const emojiRegex = /[\u{1F600}-\u{1F64F}]|[\u{1F300}-\u{1F5FF}]|[\u{1F680}-\u{1F6FF}]|[\u{1F1E0}-\u{1F1FF}]|[\u{2600}-\u{26FF}]|[\u{2700}-\u{27BF}]/u;
  
  return emojiRegex.test(normalizedEmoji);
};

/**
 * Get platform-specific emoji font family
 */
export const getEmojiFontFamily = (): string => {
  switch (Platform.OS) {
    case 'ios':
      return 'Apple Color Emoji';
    case 'android':
      return 'Noto Color Emoji';
    case 'web':
      return 'Apple Color Emoji, Segoe UI Emoji, Noto Color Emoji, sans-serif';
    default:
      return 'system-ui';
  }
};

/**
 * Get optimal emoji size for the current platform and screen
 */
export const getOptimalEmojiSize = (baseSize: number, screenWidth: number): number => {
  const minSize = 24;
  const maxSize = 120;
  
  // Platform-specific adjustments
  let platformMultiplier = 1;
  
  switch (Platform.OS) {
    case 'ios':
      platformMultiplier = 1.0; // iOS renders emojis well at base size
      break;
    case 'android':
      platformMultiplier = 1.1; // Android might need slightly larger emojis
      break;
    case 'web':
      platformMultiplier = 0.9; // Web might render emojis slightly larger
      break;
  }
  
  // Screen size adjustments
  const screenMultiplier = screenWidth < 375 ? 0.9 : screenWidth > 768 ? 1.2 : 1.0;
  
  const calculatedSize = baseSize * platformMultiplier * screenMultiplier;
  
  return Math.max(minSize, Math.min(maxSize, calculatedSize));
};

/**
 * Process emoji array for consistent display
 */
export const processEmojisForDisplay = (emojis: string[]): string[] => {
  if (!emojis || !Array.isArray(emojis)) {
    return [];
  }
  return emojis.map(emoji => normalizeEmoji(emoji?.trim() || ''));
};

/**
 * Get emoji accessibility description
 */
export const getEmojiAccessibilityDescription = (emoji: string): string => {
  if (!emoji || typeof emoji !== 'string') {
    return 'emoji';
  }
  
  // This would ideally use a comprehensive emoji-to-text mapping
  // For now, we'll provide basic descriptions for common emojis
  const descriptions: Record<string, string> = {
    '🎬': 'movie camera',
    '🎵': 'musical note',
    '💭': 'thought bubble',
    '🏆': 'trophy',
    '⭐': 'star',
    '❤️': 'red heart',
    '❤': 'red heart', // Both with and without variation selector
    '👍': 'thumbs up',
    '🎯': 'target',
    '🔥': 'fire',
    '💡': 'light bulb',
    '🍕': 'pizza',
    '🚗': 'car',
    '🏠': 'house',
    '📱': 'mobile phone',
    '✈️': 'airplane',
    '🌟': 'glowing star',
    '🎉': 'party popper',
    '🎈': 'balloon',
    '🎂': 'birthday cake',
    '🌈': 'rainbow',
  };
  
  const normalizedEmoji = normalizeEmoji(emoji);
  return descriptions[normalizedEmoji] || `emoji ${normalizedEmoji}`;
};

/**
 * Check if emoji needs special handling on current platform
 */
export const needsEmojiPolyfill = (): boolean => {
  // Check if the platform might need emoji polyfills
  return Platform.OS === 'web' && typeof window !== 'undefined';
};

/**
 * Get emoji rendering style for current platform
 */
export const getEmojiStyle = (size: number) => {
  const baseStyle = {
    fontSize: size,
    fontFamily: getEmojiFontFamily(),
    textAlign: 'center' as const,
  };
  
  // Platform-specific adjustments
  if (Platform.OS === 'android') {
    return {
      ...baseStyle,
      includeFontPadding: false,
      textAlignVertical: 'center' as const,
    };
  }
  
  if (Platform.OS === 'web') {
    return {
      ...baseStyle,
      lineHeight: size * 1.2,
    };
  }
  
  return baseStyle;
};