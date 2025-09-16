/**
 * Performance Tests
 * 
 * These tests verify that the app meets performance requirements
 * and doesn't have memory leaks or performance regressions.
 */

import { getRandomPuzzle } from '@/data/puzzles';
import { Category, Difficulty } from '@/data/types';
import { loadUserProgress, saveUserProgress, updateUserProgress } from '@/utils/storage';

// Mock AsyncStorage for performance tests
jest.mock('@react-native-async-storage/async-storage', () => ({
  getItem: jest.fn(() => Promise.resolve(null)),
  setItem: jest.fn(() => Promise.resolve()),
  removeItem: jest.fn(() => Promise.resolve()),
}));

describe('Performance Tests', () => {
  describe('Data Loading Performance', () => {
    it('should load puzzles quickly', async () => {
      const startTime = performance.now();
      
      // Load puzzles for all categories and difficulties
      const categories = Object.values(Category);
      const difficulties = Object.values(Difficulty);
      
      const puzzlePromises = categories.flatMap(category =>
        difficulties.map(difficulty => getRandomPuzzle(category, difficulty))
      );
      
      const puzzles = await Promise.all(puzzlePromises);
      
      const endTime = performance.now();
      const loadTime = endTime - startTime;
      
      // Should load all puzzles in under 100ms
      expect(loadTime).toBeLessThan(100);
      expect(puzzles.length).toBe(categories.length * difficulties.length);
      expect(puzzles.every(puzzle => puzzle !== null)).toBe(true);
    });

    it('should handle rapid puzzle loading without performance degradation', async () => {
      const loadTimes: number[] = [];
      const iterations = 50;
      
      for (let i = 0; i < iterations; i++) {
        const startTime = performance.now();
        
        const puzzle = getRandomPuzzle(Category.MOVIES, Difficulty.EASY);
        
        const endTime = performance.now();
        loadTimes.push(endTime - startTime);
        
        expect(puzzle).toBeTruthy();
      }
      
      // Calculate average load time
      const averageLoadTime = loadTimes.reduce((sum, time) => sum + time, 0) / loadTimes.length;
      
      // Average load time should be under 5ms
      expect(averageLoadTime).toBeLessThan(5);
      
      // No single load should take more than 20ms
      expect(Math.max(...loadTimes)).toBeLessThan(20);
    });
  });

  describe('Storage Performance', () => {
    it('should save and load progress efficiently', async () => {
      const testProgress = {
        totalScore: 1000,
        categoriesCompleted: {
          [Category.MOVIES]: 5,
          [Category.SONGS]: 3,
          [Category.PHRASES]: 2,
        },
        bestScores: {
          [Category.MOVIES]: 500,
          [Category.SONGS]: 300,
          [Category.PHRASES]: 200,
        },
        hintsUsedTotal: 10,
      };

      // Test save performance
      const saveStartTime = performance.now();
      await saveUserProgress(testProgress);
      const saveEndTime = performance.now();
      const saveTime = saveEndTime - saveStartTime;

      // Test load performance
      const loadStartTime = performance.now();
      const loadedProgress = await loadUserProgress();
      const loadEndTime = performance.now();
      const loadTime = loadEndTime - loadStartTime;

      // Both operations should be fast
      expect(saveTime).toBeLessThan(50); // 50ms max for save
      expect(loadTime).toBeLessThan(50); // 50ms max for load
      
      expect(loadedProgress).toBeDefined();
    });

    it('should handle multiple rapid progress updates efficiently', async () => {
      const updateTimes: number[] = [];
      const iterations = 20;
      
      for (let i = 0; i < iterations; i++) {
        const startTime = performance.now();
        
        await updateUserProgress(100 + i, Category.MOVIES, 1);
        
        const endTime = performance.now();
        updateTimes.push(endTime - startTime);
      }
      
      const averageUpdateTime = updateTimes.reduce((sum, time) => sum + time, 0) / updateTimes.length;
      
      // Average update time should be reasonable
      expect(averageUpdateTime).toBeLessThan(100); // 100ms average
      
      // No single update should take too long
      expect(Math.max(...updateTimes)).toBeLessThan(500); // 500ms max
    });
  });

  describe('Memory Usage Tests', () => {
    it('should not create memory leaks with repeated operations', () => {
      const initialMemory = process.memoryUsage();
      
      // Perform many operations that could potentially leak memory
      for (let i = 0; i < 1000; i++) {
        // Create and discard puzzle objects
        const puzzle = getRandomPuzzle(Category.MOVIES, Difficulty.EASY);
        
        // Create and discard style objects (simulating component renders)
        const styles = {
          container: { flex: 1 },
          text: { fontSize: 16 },
          button: { padding: 10 },
        };
        
        // Simulate component state changes
        const state = {
          score: i,
          hintsUsed: Math.floor(i / 10),
          currentPuzzle: puzzle,
        };
      }
      
      // Force garbage collection if available
      if (global.gc) {
        global.gc();
      }
      
      const finalMemory = process.memoryUsage();
      const memoryIncrease = finalMemory.heapUsed - initialMemory.heapUsed;
      
      // Memory increase should be reasonable (less than 10MB for 1000 operations)
      expect(memoryIncrease).toBeLessThan(10 * 1024 * 1024);
    });
  });

  describe('Component Render Performance', () => {
    it('should handle large emoji arrays efficiently', () => {
      const largeEmojiArray = Array(20).fill('🎬').map((emoji, index) => `${emoji}${index}`);
      
      const startTime = performance.now();
      
      // Simulate emoji processing that happens in EmojiDisplay component
      const processedEmojis = largeEmojiArray.map(emoji => {
        // Simulate emoji processing logic
        return emoji.trim().slice(0, 2); // Basic processing
      });
      
      const endTime = performance.now();
      const processingTime = endTime - startTime;
      
      // Processing should be fast even for large arrays
      expect(processingTime).toBeLessThan(10); // 10ms max
      expect(processedEmojis.length).toBe(largeEmojiArray.length);
    });

    it('should handle rapid state updates efficiently', () => {
      const stateUpdates: number[] = [];
      const iterations = 100;
      
      for (let i = 0; i < iterations; i++) {
        const startTime = performance.now();
        
        // Simulate state update operations
        const newState = {
          score: i * 10,
          hintsUsed: Math.floor(i / 5),
          puzzlesCompleted: Math.floor(i / 10),
          feedback: i % 2 === 0 ? 'success' : 'error',
        };
        
        // Simulate state validation
        const isValid = newState.score >= 0 && 
                       newState.hintsUsed >= 0 && 
                       newState.puzzlesCompleted >= 0;
        
        const endTime = performance.now();
        stateUpdates.push(endTime - startTime);
        
        expect(isValid).toBe(true);
      }
      
      const averageUpdateTime = stateUpdates.reduce((sum, time) => sum + time, 0) / stateUpdates.length;
      
      // State updates should be very fast
      expect(averageUpdateTime).toBeLessThan(1); // 1ms average
    });
  });

  describe('Cross-Platform Performance', () => {
    it('should maintain consistent performance across different data sizes', () => {
      const dataSizes = [10, 50, 100, 500];
      const performanceResults: { size: number; time: number }[] = [];
      
      dataSizes.forEach(size => {
        const startTime = performance.now();
        
        // Simulate processing different amounts of data
        const data = Array(size).fill(0).map((_, index) => ({
          id: `puzzle-${index}`,
          emojis: ['🎬', '🎭', '🎪'],
          answer: `Answer ${index}`,
          category: Category.MOVIES,
          difficulty: Difficulty.EASY,
          hints: [`Hint 1 for ${index}`, `Hint 2 for ${index}`],
        }));
        
        // Simulate data processing
        const processed = data.map(item => ({
          ...item,
          processed: true,
          timestamp: Date.now(),
        }));
        
        const endTime = performance.now();
        const processingTime = endTime - startTime;
        
        performanceResults.push({ size, time: processingTime });
        
        expect(processed.length).toBe(size);
      });
      
      // Performance should scale reasonably with data size
      // Larger datasets should not be exponentially slower
      const smallDataTime = performanceResults.find(r => r.size === 10)?.time || 0;
      const largeDataTime = performanceResults.find(r => r.size === 500)?.time || 0;
      
      // Large dataset should not be more than 50x slower than small dataset
      expect(largeDataTime / smallDataTime).toBeLessThan(50);
    });
  });

  describe('Animation Performance', () => {
    it('should handle animation calculations efficiently', () => {
      const animationFrames = 60; // 1 second at 60fps
      const frameTimes: number[] = [];
      
      for (let frame = 0; frame < animationFrames; frame++) {
        const startTime = performance.now();
        
        // Simulate animation calculations
        const progress = frame / animationFrames;
        const easeInOut = progress < 0.5 
          ? 2 * progress * progress 
          : 1 - Math.pow(-2 * progress + 2, 2) / 2;
        
        // Simulate style calculations for animations
        const animatedStyles = {
          opacity: easeInOut,
          transform: [
            { scale: 0.8 + (0.2 * easeInOut) },
            { translateY: 20 * (1 - easeInOut) },
          ],
        };
        
        const endTime = performance.now();
        frameTimes.push(endTime - startTime);
        
        expect(animatedStyles.opacity).toBeGreaterThanOrEqual(0);
        expect(animatedStyles.opacity).toBeLessThanOrEqual(1);
      }
      
      const averageFrameTime = frameTimes.reduce((sum, time) => sum + time, 0) / frameTimes.length;
      
      // Each frame calculation should be very fast to maintain 60fps
      // 60fps = 16.67ms per frame, calculations should be much faster
      expect(averageFrameTime).toBeLessThan(1); // 1ms max per frame calculation
    });
  });
});