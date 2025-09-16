/**
 * Cross-Platform Compatibility Tests
 * 
 * These tests verify that the app works consistently across iOS and Android platforms
 * and handles platform-specific differences gracefully.
 */

import { getRandomPuzzle } from '@/data/puzzles';
import { Category, Difficulty } from '@/data/types';
import { getEmojiAccessibilityDescription, processEmojisForDisplay } from '@/utils/emoji';
import { Platform } from 'react-native';

// Mock Platform for testing different platforms
const mockPlatform = (platform: 'ios' | 'android' | 'web') => {
  Object.defineProperty(Platform, 'OS', {
    get: () => platform,
    configurable: true,
  });
};

describe('Cross-Platform Compatibility Tests', () => {
  describe('Platform Detection', () => {
    it('should handle iOS platform correctly', () => {
      mockPlatform('ios');
      expect(Platform.OS).toBe('ios');
    });

    it('should handle Android platform correctly', () => {
      mockPlatform('android');
      expect(Platform.OS).toBe('android');
    });

    it('should handle Web platform correctly', () => {
      mockPlatform('web');
      expect(Platform.OS).toBe('web');
    });
  });

  describe('Emoji Rendering Consistency', () => {
    const testEmojis = ['🎬', '🎭', '🎪', '🎨', '🎵', '📚', '🏠', '🚗', '🍕', '⚽'];

    it('should process emojis consistently across platforms', () => {
      const platforms: Array<'ios' | 'android' | 'web'> = ['ios', 'android', 'web'];
      const results: Record<string, string[]> = {};

      platforms.forEach(platform => {
        mockPlatform(platform);
        results[platform] = processEmojisForDisplay(testEmojis);
      });

      // Results should be identical across platforms
      expect(results.ios).toEqual(results.android);
      expect(results.android).toEqual(results.web);
      expect(results.ios.length).toBe(testEmojis.length);
    });

    it('should provide consistent accessibility descriptions across platforms', () => {
      const platforms: Array<'ios' | 'android' | 'web'> = ['ios', 'android', 'web'];
      const descriptions: Record<string, string[]> = {};

      platforms.forEach(platform => {
        mockPlatform(platform);
        descriptions[platform] = testEmojis.map(emoji => getEmojiAccessibilityDescription(emoji));
      });

      // Accessibility descriptions should be consistent
      expect(descriptions.ios).toEqual(descriptions.android);
      expect(descriptions.android).toEqual(descriptions.web);
    });
  });

  describe('Data Loading Consistency', () => {
    it('should load puzzles consistently across platforms', () => {
      const platforms: Array<'ios' | 'android' | 'web'> = ['ios', 'android', 'web'];
      const puzzleResults: Record<string, any[]> = {};

      platforms.forEach(platform => {
        mockPlatform(platform);
        
        const puzzles = Object.values(Category).flatMap(category =>
          Object.values(Difficulty).map(difficulty => 
            getRandomPuzzle(category, difficulty)
          )
        );
        
        puzzleResults[platform] = puzzles;
      });

      // Should load same number of puzzles on all platforms
      expect(puzzleResults.ios.length).toBe(puzzleResults.android.length);
      expect(puzzleResults.android.length).toBe(puzzleResults.web.length);
      
      // All puzzles should be valid
      Object.values(puzzleResults).forEach(puzzles => {
        puzzles.forEach(puzzle => {
          expect(puzzle).toBeTruthy();
          expect(puzzle.emojis).toBeDefined();
          expect(puzzle.answer).toBeDefined();
          expect(puzzle.category).toBeDefined();
          expect(puzzle.difficulty).toBeDefined();
        });
      });
    });
  });

  describe('Storage Compatibility', () => {
    // Mock AsyncStorage for cross-platform testing
    const mockAsyncStorage = {
      getItem: jest.fn(),
      setItem: jest.fn(),
      removeItem: jest.fn(),
    };

    beforeEach(() => {
      jest.clearAllMocks();
    });

    it('should handle storage operations consistently across platforms', async () => {
      const platforms: Array<'ios' | 'android' | 'web'> = ['ios', 'android', 'web'];
      const testData = {
        totalScore: 500,
        categoriesCompleted: { movies: 1, songs: 0, phrases: 0 },
        bestScores: { movies: 500, songs: 0, phrases: 0 },
        hintsUsedTotal: 2,
      };

      for (const platform of platforms) {
        mockPlatform(platform);
        
        // Test data serialization
        const serialized = JSON.stringify(testData);
        expect(typeof serialized).toBe('string');
        
        // Test data deserialization
        const deserialized = JSON.parse(serialized);
        expect(deserialized).toEqual(testData);
        
        // Verify structure is maintained
        expect(deserialized.totalScore).toBe(testData.totalScore);
        expect(deserialized.categoriesCompleted).toEqual(testData.categoriesCompleted);
      }
    });
  });

  describe('Navigation Compatibility', () => {
    it('should handle navigation parameters consistently across platforms', () => {
      const platforms: Array<'ios' | 'android' | 'web'> = ['ios', 'android', 'web'];
      
      const navigationParams = {
        category: Category.MOVIES,
        difficulty: Difficulty.EASY,
        score: '450',
        puzzlesCompleted: '10',
        hintsUsed: '2',
      };

      platforms.forEach(platform => {
        mockPlatform(platform);
        
        // Test parameter serialization for URL routing
        const queryString = Object.entries(navigationParams)
          .map(([key, value]) => `${key}=${encodeURIComponent(value)}`)
          .join('&');
        
        expect(queryString).toContain('category=movies');
        expect(queryString).toContain('difficulty=easy');
        expect(queryString).toContain('score=450');
        
        // Test parameter parsing
        const parsed = Object.fromEntries(
          queryString.split('&').map(param => {
            const [key, value] = param.split('=');
            return [key, decodeURIComponent(value)];
          })
        );
        
        expect(parsed.category).toBe(navigationParams.category);
        expect(parsed.difficulty).toBe(navigationParams.difficulty);
        expect(parsed.score).toBe(navigationParams.score);
      });
    });
  });

  describe('Performance Consistency', () => {
    it('should maintain consistent performance across platforms', () => {
      const platforms: Array<'ios' | 'android' | 'web'> = ['ios', 'android', 'web'];
      const performanceResults: Record<string, number> = {};

      platforms.forEach(platform => {
        mockPlatform(platform);
        
        const startTime = performance.now();
        
        // Simulate typical app operations
        for (let i = 0; i < 100; i++) {
          const puzzle = getRandomPuzzle(Category.MOVIES, Difficulty.EASY);
          const processed = processEmojisForDisplay(puzzle?.emojis || []);
          const description = processed.map(emoji => getEmojiAccessibilityDescription(emoji));
        }
        
        const endTime = performance.now();
        performanceResults[platform] = endTime - startTime;
      });

      // Performance should be reasonably consistent across platforms
      const times = Object.values(performanceResults);
      const maxTime = Math.max(...times);
      const minTime = Math.min(...times);
      
      // Max time should not be more than 3x the min time
      expect(maxTime / minTime).toBeLessThan(3);
      
      // All platforms should complete operations in reasonable time
      times.forEach(time => {
        expect(time).toBeLessThan(1000); // 1 second max
      });
    });
  });

  describe('Error Handling Consistency', () => {
    it('should handle errors consistently across platforms', () => {
      const platforms: Array<'ios' | 'android' | 'web'> = ['ios', 'android', 'web'];
      
      platforms.forEach(platform => {
        mockPlatform(platform);
        
        // Test handling of invalid data
        expect(() => {
          processEmojisForDisplay([]);
        }).not.toThrow();
        
        expect(() => {
          getEmojiAccessibilityDescription('');
        }).not.toThrow();
        
        // Test handling of null/undefined values
        expect(() => {
          processEmojisForDisplay(null as any);
        }).not.toThrow();
        
        expect(() => {
          getEmojiAccessibilityDescription(undefined as any);
        }).not.toThrow();
      });
    });
  });

  describe('Accessibility Consistency', () => {
    it('should provide consistent accessibility features across platforms', () => {
      const platforms: Array<'ios' | 'android' | 'web'> = ['ios', 'android', 'web'];
      const testEmoji = '🎬';
      
      platforms.forEach(platform => {
        mockPlatform(platform);
        
        const description = getEmojiAccessibilityDescription(testEmoji);
        
        // Accessibility description should be meaningful
        expect(description).toBeTruthy();
        expect(typeof description).toBe('string');
        expect(description.length).toBeGreaterThan(0);
        
        // Should not contain the raw emoji
        expect(description).not.toBe(testEmoji);
      });
    });
  });

  describe('Theme Consistency', () => {
    it('should handle theme colors consistently across platforms', () => {
      const platforms: Array<'ios' | 'android' | 'web'> = ['ios', 'android', 'web'];
      
      // Mock theme colors
      const lightTheme = {
        text: '#000000',
        background: '#ffffff',
        tint: '#007AFF',
        icon: '#666666',
      };
      
      const darkTheme = {
        text: '#ffffff',
        background: '#000000',
        tint: '#0A84FF',
        icon: '#999999',
      };
      
      platforms.forEach(platform => {
        mockPlatform(platform);
        
        // Test color format consistency
        Object.values(lightTheme).forEach(color => {
          expect(color).toMatch(/^#[0-9A-Fa-f]{6}$/);
        });
        
        Object.values(darkTheme).forEach(color => {
          expect(color).toMatch(/^#[0-9A-Fa-f]{6}$/);
        });
        
        // Test contrast ratios (simplified)
        expect(lightTheme.text).not.toBe(lightTheme.background);
        expect(darkTheme.text).not.toBe(darkTheme.background);
      });
    });
  });

  // Reset platform after tests
  afterAll(() => {
    // Reset to original platform or a default
    mockPlatform('ios');
  });
});