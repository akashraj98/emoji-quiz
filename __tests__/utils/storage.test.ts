import AsyncStorage from '@react-native-async-storage/async-storage';
import { Category, UserProgress } from '../../data/types';
import {
    checkMilestones,
    clearUserProgress,
    exportUserProgress,
    getCategoryProgress,
    getProgressStats,
    importUserProgress,
    loadUserProgress,
    saveUserProgress,
    updateUserProgress,
} from '../../utils/storage';

// Mock AsyncStorage
jest.mock('@react-native-async-storage/async-storage', () => ({
  setItem: jest.fn(),
  getItem: jest.fn(),
  removeItem: jest.fn(),
}));

const mockAsyncStorage = AsyncStorage as jest.Mocked<typeof AsyncStorage>;

describe('storage utilities', () => {
  beforeEach(() => {
    jest.clearAllMocks();
  });

  const mockProgress: UserProgress = {
    totalScore: 500,
    categoriesCompleted: {
      [Category.MOVIES]: 3,
      [Category.SONGS]: 2,
      [Category.PHRASES]: 1,
    },
    bestScores: {
      [Category.MOVIES]: 200,
      [Category.SONGS]: 150,
      [Category.PHRASES]: 100,
    },
    hintsUsedTotal: 10,
  };

  describe('saveUserProgress', () => {
    it('should save progress to AsyncStorage', async () => {
      mockAsyncStorage.setItem.mockResolvedValue();

      await saveUserProgress(mockProgress);

      expect(mockAsyncStorage.setItem).toHaveBeenCalledWith(
        '@emoji_quiz_user_progress',
        JSON.stringify(mockProgress)
      );
    });

    it('should throw error if save fails', async () => {
      mockAsyncStorage.setItem.mockRejectedValue(new Error('Storage error'));

      await expect(saveUserProgress(mockProgress)).rejects.toThrow('Failed to save progress');
    });
  });

  describe('loadUserProgress', () => {
    it('should load progress from AsyncStorage', async () => {
      mockAsyncStorage.getItem.mockResolvedValue(JSON.stringify(mockProgress));

      const result = await loadUserProgress();

      expect(result).toEqual(mockProgress);
      expect(mockAsyncStorage.getItem).toHaveBeenCalledWith('@emoji_quiz_user_progress');
    });

    it('should return default progress if no saved data exists', async () => {
      mockAsyncStorage.getItem.mockResolvedValue(null);

      const result = await loadUserProgress();

      expect(result.totalScore).toBe(0);
      expect(result.categoriesCompleted[Category.MOVIES]).toBe(0);
      expect(result.bestScores[Category.MOVIES]).toBe(0);
      expect(result.hintsUsedTotal).toBe(0);
    });

    it('should return default progress if loading fails', async () => {
      mockAsyncStorage.getItem.mockRejectedValue(new Error('Storage error'));

      const result = await loadUserProgress();

      expect(result.totalScore).toBe(0);
    });

    it('should merge with defaults for partial data', async () => {
      const partialProgress = {
        totalScore: 100,
        categoriesCompleted: {
          [Category.MOVIES]: 1,
        },
      };
      mockAsyncStorage.getItem.mockResolvedValue(JSON.stringify(partialProgress));

      const result = await loadUserProgress();

      expect(result.totalScore).toBe(100);
      expect(result.categoriesCompleted[Category.MOVIES]).toBe(1);
      expect(result.categoriesCompleted[Category.SONGS]).toBe(0);
      expect(result.bestScores[Category.MOVIES]).toBe(0);
    });
  });

  describe('clearUserProgress', () => {
    it('should remove progress from AsyncStorage', async () => {
      mockAsyncStorage.removeItem.mockResolvedValue();

      await clearUserProgress();

      expect(mockAsyncStorage.removeItem).toHaveBeenCalledWith('@emoji_quiz_user_progress');
    });

    it('should throw error if clear fails', async () => {
      mockAsyncStorage.removeItem.mockRejectedValue(new Error('Storage error'));

      await expect(clearUserProgress()).rejects.toThrow('Failed to clear progress');
    });
  });

  describe('updateUserProgress', () => {
    it('should update progress with new session data', async () => {
      mockAsyncStorage.getItem.mockResolvedValue(JSON.stringify(mockProgress));
      mockAsyncStorage.setItem.mockResolvedValue();

      const result = await updateUserProgress(100, Category.MOVIES, 2);

      expect(result.totalScore).toBe(600); // 500 + 100
      expect(result.categoriesCompleted[Category.MOVIES]).toBe(4); // 3 + 1
      expect(result.bestScores[Category.MOVIES]).toBe(200); // max(200, 100) = 200
      expect(result.hintsUsedTotal).toBe(12); // 10 + 2
    });

    it('should update best score if session score is higher', async () => {
      mockAsyncStorage.getItem.mockResolvedValue(JSON.stringify(mockProgress));
      mockAsyncStorage.setItem.mockResolvedValue();

      const result = await updateUserProgress(250, Category.MOVIES, 0);

      expect(result.bestScores[Category.MOVIES]).toBe(250); // max(200, 250) = 250
    });

    it('should throw error if update fails', async () => {
      // First call succeeds (for loading current progress), second call fails (for saving)
      mockAsyncStorage.getItem.mockResolvedValue(JSON.stringify(mockProgress));
      mockAsyncStorage.setItem.mockRejectedValue(new Error('Storage error'));

      await expect(updateUserProgress(100, Category.MOVIES, 2)).rejects.toThrow(
        'Failed to update progress'
      );
    });
  });

  describe('getProgressStats', () => {
    it('should calculate correct statistics', () => {
      const stats = getProgressStats(mockProgress);

      expect(stats.totalGamesPlayed).toBe(6); // 3 + 2 + 1
      expect(stats.averageScore).toBe(83); // 500 / 6 = 83.33, rounded to 83
      expect(stats.favoriteCategory).toBe(Category.MOVIES); // most played
      expect(stats.totalHintsUsed).toBe(10);
      expect(stats.averageHintsPerGame).toBe(1.7); // 10 / 6 = 1.67, rounded to 1.7
    });

    it('should handle zero games played', () => {
      const emptyProgress: UserProgress = {
        totalScore: 0,
        categoriesCompleted: {
          [Category.MOVIES]: 0,
          [Category.SONGS]: 0,
          [Category.PHRASES]: 0,
        },
        bestScores: {
          [Category.MOVIES]: 0,
          [Category.SONGS]: 0,
          [Category.PHRASES]: 0,
        },
        hintsUsedTotal: 0,
      };

      const stats = getProgressStats(emptyProgress);

      expect(stats.totalGamesPlayed).toBe(0);
      expect(stats.averageScore).toBe(0);
      expect(stats.favoriteCategory).toBeNull();
      expect(stats.averageHintsPerGame).toBe(0);
    });
  });

  describe('getCategoryProgress', () => {
    it('should return category-specific progress', () => {
      const categoryProgress = getCategoryProgress(mockProgress, Category.MOVIES);

      expect(categoryProgress.gamesPlayed).toBe(3);
      expect(categoryProgress.bestScore).toBe(200);
      expect(categoryProgress.averageScore).toBe(140); // 200 * 0.7 = 140
      expect(categoryProgress.totalScore).toBe(420); // 140 * 3 = 420
    });

    it('should handle category with no games played', () => {
      const emptyProgress: UserProgress = {
        totalScore: 0,
        categoriesCompleted: {
          [Category.MOVIES]: 0,
          [Category.SONGS]: 0,
          [Category.PHRASES]: 0,
        },
        bestScores: {
          [Category.MOVIES]: 0,
          [Category.SONGS]: 0,
          [Category.PHRASES]: 0,
        },
        hintsUsedTotal: 0,
      };

      const categoryProgress = getCategoryProgress(emptyProgress, Category.MOVIES);

      expect(categoryProgress.gamesPlayed).toBe(0);
      expect(categoryProgress.bestScore).toBe(0);
      expect(categoryProgress.averageScore).toBe(0);
      expect(categoryProgress.totalScore).toBe(0);
    });
  });

  describe('checkMilestones', () => {
    it('should correctly identify achieved milestones', () => {
      const milestones = checkMilestones(mockProgress);

      const achievedMilestones = milestones.allMilestones.filter(m => m.achieved);
      const achievedNames = achievedMilestones.map(m => m.name);

      expect(achievedNames).toContain('First Game');
      expect(achievedNames).toContain('Category Explorer');
      expect(achievedNames).not.toContain('Dedicated Player'); // 6 games < 10
      expect(achievedNames).not.toContain('Score Master'); // 500 < 1000
      expect(achievedNames).not.toContain('High Scorer'); // best score 200 < 500
    });

    it('should handle empty progress', () => {
      const emptyProgress: UserProgress = {
        totalScore: 0,
        categoriesCompleted: {
          [Category.MOVIES]: 0,
          [Category.SONGS]: 0,
          [Category.PHRASES]: 0,
        },
        bestScores: {
          [Category.MOVIES]: 0,
          [Category.SONGS]: 0,
          [Category.PHRASES]: 0,
        },
        hintsUsedTotal: 0,
      };

      const milestones = checkMilestones(emptyProgress);
      const achievedMilestones = milestones.allMilestones.filter(m => m.achieved);

      expect(achievedMilestones).toHaveLength(0);
    });
  });

  describe('exportUserProgress', () => {
    it('should export progress as JSON string', async () => {
      mockAsyncStorage.getItem.mockResolvedValue(JSON.stringify(mockProgress));

      const exported = await exportUserProgress();
      const parsed = JSON.parse(exported);

      expect(parsed).toEqual(mockProgress);
    });

    it('should return default progress if export fails', async () => {
      mockAsyncStorage.getItem.mockRejectedValue(new Error('Storage error'));

      const exported = await exportUserProgress();
      const parsed = JSON.parse(exported);

      // Should return default progress when loading fails
      expect(parsed.totalScore).toBe(0);
      expect(parsed.categoriesCompleted[Category.MOVIES]).toBe(0);
    });
  });

  describe('importUserProgress', () => {
    it('should import and save valid progress data', async () => {
      mockAsyncStorage.setItem.mockResolvedValue();
      const progressJson = JSON.stringify(mockProgress);

      const result = await importUserProgress(progressJson);

      expect(result).toEqual(mockProgress);
      expect(mockAsyncStorage.setItem).toHaveBeenCalledWith(
        '@emoji_quiz_user_progress',
        JSON.stringify(mockProgress)
      );
    });

    it('should merge imported data with defaults', async () => {
      mockAsyncStorage.setItem.mockResolvedValue();
      const partialProgress = {
        totalScore: 100,
        categoriesCompleted: {
          [Category.MOVIES]: 1,
        },
        bestScores: {
          [Category.MOVIES]: 50,
        },
        hintsUsedTotal: 5,
      };
      const progressJson = JSON.stringify(partialProgress);

      const result = await importUserProgress(progressJson);

      expect(result.totalScore).toBe(100);
      expect(result.categoriesCompleted[Category.MOVIES]).toBe(1);
      expect(result.categoriesCompleted[Category.SONGS]).toBe(0);
      expect(result.bestScores[Category.MOVIES]).toBe(50);
      expect(result.bestScores[Category.SONGS]).toBe(0);
    });

    it('should throw error for invalid JSON', async () => {
      await expect(importUserProgress('invalid json')).rejects.toThrow(
        'Failed to import progress data'
      );
    });

    it('should throw error for invalid data structure', async () => {
      const invalidData = JSON.stringify({ invalid: 'data' });

      await expect(importUserProgress(invalidData)).rejects.toThrow(
        'Failed to import progress data'
      );
    });
  });
});