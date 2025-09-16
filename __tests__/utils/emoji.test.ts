import { Platform } from 'react-native';
import {
    getEmojiAccessibilityDescription,
    getEmojiStyle,
    getOptimalEmojiSize,
    isEmojiSupported,
    normalizeEmoji,
    processEmojisForDisplay,
} from '../../utils/emoji';

// Mock Platform
jest.mock('react-native', () => ({
  Platform: {
    OS: 'ios',
  },
}));

describe('Emoji Utils', () => {
  describe('normalizeEmoji', () => {
    it('should remove variation selectors', () => {
      const emojiWithVariation = '❤️'; // Heart with variation selector
      const normalized = normalizeEmoji(emojiWithVariation);
      
      expect(normalized).toBe('❤'); // Should remove the variation selector
    });

    it('should return emoji unchanged if no variation selector', () => {
      const emoji = '🎬';
      const normalized = normalizeEmoji(emoji);
      
      expect(normalized).toBe('🎬');
    });
  });

  describe('isEmojiSupported', () => {
    it('should return true for common emojis', () => {
      expect(isEmojiSupported('🎬')).toBe(true);
      expect(isEmojiSupported('🎵')).toBe(true);
      expect(isEmojiSupported('❤️')).toBe(true);
    });

    it('should return false for non-emoji characters', () => {
      expect(isEmojiSupported('A')).toBe(false);
      expect(isEmojiSupported('123')).toBe(false);
    });
  });

  describe('getOptimalEmojiSize', () => {
    it('should return appropriate size for iOS', () => {
      const size = getOptimalEmojiSize(60, 375);
      
      expect(size).toBeGreaterThanOrEqual(24);
      expect(size).toBeLessThanOrEqual(120);
    });

    it('should adjust for small screens', () => {
      const smallScreenSize = getOptimalEmojiSize(60, 320);
      const normalScreenSize = getOptimalEmojiSize(60, 375);
      
      expect(smallScreenSize).toBeLessThan(normalScreenSize);
    });

    it('should adjust for large screens', () => {
      const largeScreenSize = getOptimalEmojiSize(60, 800);
      const normalScreenSize = getOptimalEmojiSize(60, 375);
      
      expect(largeScreenSize).toBeGreaterThan(normalScreenSize);
    });

    it('should respect minimum and maximum bounds', () => {
      const verySmallSize = getOptimalEmojiSize(10, 200);
      const veryLargeSize = getOptimalEmojiSize(200, 1200);
      
      expect(verySmallSize).toBeGreaterThanOrEqual(24);
      expect(veryLargeSize).toBeLessThanOrEqual(120);
    });
  });

  describe('processEmojisForDisplay', () => {
    it('should normalize all emojis in array', () => {
      const emojis = ['🎬 ', ' 🎵', '❤️'];
      const processed = processEmojisForDisplay(emojis);
      
      expect(processed).toEqual(['🎬', '🎵', '❤']); // Heart should have variation selector removed
    });

    it('should handle empty array', () => {
      const processed = processEmojisForDisplay([]);
      
      expect(processed).toEqual([]);
    });
  });

  describe('getEmojiAccessibilityDescription', () => {
    it('should return description for known emojis', () => {
      expect(getEmojiAccessibilityDescription('🎬')).toBe('movie camera');
      expect(getEmojiAccessibilityDescription('🎵')).toBe('musical note');
      expect(getEmojiAccessibilityDescription('❤')).toBe('red heart'); // Use normalized version
    });

    it('should return generic description for unknown emojis', () => {
      const description = getEmojiAccessibilityDescription('🦄');
      
      expect(description).toContain('emoji');
    });
  });

  describe('getEmojiStyle', () => {
    it('should return base style with font family', () => {
      const style = getEmojiStyle(24);
      
      expect(style.fontSize).toBe(24);
      expect(style.fontFamily).toBe('Apple Color Emoji');
      expect(style.textAlign).toBe('center');
    });

    it('should include platform-specific properties for Android', () => {
      // Mock Android platform
      (Platform as any).OS = 'android';
      
      const style = getEmojiStyle(24) as any;
      
      expect(style.includeFontPadding).toBe(false);
      expect(style.textAlignVertical).toBe('center');
    });

    it('should include web-specific properties', () => {
      // Mock web platform
      (Platform as any).OS = 'web';
      
      const style = getEmojiStyle(24) as any;
      
      expect(style.lineHeight).toBeCloseTo(28.8); // 24 * 1.2
      // Note: display property removed for React Native compatibility
      expect(style.fontSize).toBe(24);
    });
  });
});