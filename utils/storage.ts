import AsyncStorage from '@react-native-async-storage/async-storage';
import { Category, UserProgress } from '../data/types';

/**
 * Storage keys for different data types
 */
const STORAGE_KEYS = {
  USER_PROGRESS: '@emoji_quiz_user_progress',
  GAME_SETTINGS: '@emoji_quiz_game_settings',
} as const;

/**
 * Default user progress structure
 */
const DEFAULT_USER_PROGRESS: UserProgress = {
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

/**
 * Save user progress to AsyncStorage
 */
export async function saveUserProgress(progress: UserProgress): Promise<void> {
  try {
    const progressJson = JSON.stringify(progress);
    await AsyncStorage.setItem(STORAGE_KEYS.USER_PROGRESS, progressJson);
  } catch (error) {
    console.error('Failed to save user progress:', error);
    throw new Error('Failed to save progress');
  }
}

/**
 * Load user progress from AsyncStorage
 */
export async function loadUserProgress(): Promise<UserProgress> {
  try {
    const progressJson = await AsyncStorage.getItem(STORAGE_KEYS.USER_PROGRESS);
    
    if (progressJson === null) {
      // No saved progress, return default
      return DEFAULT_USER_PROGRESS;
    }
    
    const progress = JSON.parse(progressJson) as UserProgress;
    
    // Validate and merge with defaults to handle schema changes
    return {
      ...DEFAULT_USER_PROGRESS,
      ...progress,
      categoriesCompleted: {
        ...DEFAULT_USER_PROGRESS.categoriesCompleted,
        ...progress.categoriesCompleted,
      },
      bestScores: {
        ...DEFAULT_USER_PROGRESS.bestScores,
        ...progress.bestScores,
      },
    };
  } catch (error) {
    console.error('Failed to load user progress:', error);
    // Return default progress if loading fails
    return DEFAULT_USER_PROGRESS;
  }
}

/**
 * Clear all user progress (reset game)
 */
export async function clearUserProgress(): Promise<void> {
  try {
    await AsyncStorage.removeItem(STORAGE_KEYS.USER_PROGRESS);
  } catch (error) {
    console.error('Failed to clear user progress:', error);
    throw new Error('Failed to clear progress');
  }
}

/**
 * Update user progress with new game session data
 */
export async function updateUserProgress(
  sessionScore: number,
  category: Category,
  hintsUsed: number
): Promise<UserProgress> {
  try {
    const currentProgress = await loadUserProgress();
    
    const updatedProgress: UserProgress = {
      totalScore: currentProgress.totalScore + sessionScore,
      categoriesCompleted: {
        ...currentProgress.categoriesCompleted,
        [category]: currentProgress.categoriesCompleted[category] + 1,
      },
      bestScores: {
        ...currentProgress.bestScores,
        [category]: Math.max(currentProgress.bestScores[category], sessionScore),
      },
      hintsUsedTotal: currentProgress.hintsUsedTotal + hintsUsed,
    };
    
    await saveUserProgress(updatedProgress);
    return updatedProgress;
  } catch (error) {
    console.error('Failed to update user progress:', error);
    throw new Error('Failed to update progress');
  }
}

/**
 * Get progress statistics for display
 */
export function getProgressStats(progress: UserProgress): {
  totalGamesPlayed: number;
  averageScore: number;
  favoriteCategory: Category | null;
  totalHintsUsed: number;
  averageHintsPerGame: number;
} {
  const totalGamesPlayed = Object.values(progress.categoriesCompleted).reduce(
    (sum, count) => sum + count,
    0
  );
  
  const averageScore = totalGamesPlayed > 0 ? progress.totalScore / totalGamesPlayed : 0;
  
  // Find favorite category (most played)
  let favoriteCategory: Category | null = null;
  let maxGames = 0;
  
  for (const [category, gamesPlayed] of Object.entries(progress.categoriesCompleted)) {
    if (gamesPlayed > maxGames) {
      maxGames = gamesPlayed;
      favoriteCategory = category as Category;
    }
  }
  
  const averageHintsPerGame = totalGamesPlayed > 0 ? progress.hintsUsedTotal / totalGamesPlayed : 0;
  
  return {
    totalGamesPlayed,
    averageScore: Math.round(averageScore),
    favoriteCategory,
    totalHintsUsed: progress.hintsUsedTotal,
    averageHintsPerGame: Math.round(averageHintsPerGame * 10) / 10, // Round to 1 decimal
  };
}

/**
 * Get category-specific progress information
 */
export function getCategoryProgress(
  progress: UserProgress,
  category: Category
): {
  gamesPlayed: number;
  bestScore: number;
  totalScore: number;
  averageScore: number;
} {
  const gamesPlayed = progress.categoriesCompleted[category];
  const bestScore = progress.bestScores[category];
  
  // Calculate total score for this category (approximation based on best score and games played)
  // This is a simplified calculation since we don't store per-category total scores
  const averageScore = gamesPlayed > 0 ? bestScore * 0.7 : 0; // Assume average is 70% of best
  const totalScore = Math.round(averageScore * gamesPlayed);
  
  return {
    gamesPlayed,
    bestScore,
    totalScore,
    averageScore: Math.round(averageScore),
  };
}

/**
 * Check if user has achieved any milestones
 */
export function checkMilestones(progress: UserProgress): {
  newMilestones: string[];
  allMilestones: { name: string; achieved: boolean; description: string }[];
} {
  const milestones = [
    {
      name: 'First Game',
      achieved: Object.values(progress.categoriesCompleted).some(count => count > 0),
      description: 'Complete your first game',
    },
    {
      name: 'Score Master',
      achieved: progress.totalScore >= 1000,
      description: 'Reach a total score of 1000 points',
    },
    {
      name: 'Category Explorer',
      achieved: Object.values(progress.categoriesCompleted).every(count => count > 0),
      description: 'Play at least one game in each category',
    },
    {
      name: 'Dedicated Player',
      achieved: Object.values(progress.categoriesCompleted).reduce((sum, count) => sum + count, 0) >= 10,
      description: 'Complete 10 games total',
    },
    {
      name: 'High Scorer',
      achieved: Object.values(progress.bestScores).some(score => score >= 500),
      description: 'Achieve a score of 500 or more in any category',
    },
    {
      name: 'Hint Master',
      achieved: progress.hintsUsedTotal >= 50,
      description: 'Use 50 hints total (maybe try without hints next time!)',
    },
  ];
  
  // For now, we'll return empty new milestones since we don't track previous state
  // In a real implementation, you'd compare with previously saved milestone state
  const newMilestones: string[] = [];
  
  return {
    newMilestones,
    allMilestones: milestones,
  };
}

/**
 * Export user progress data (for backup or sharing)
 */
export async function exportUserProgress(): Promise<string> {
  try {
    const progress = await loadUserProgress();
    return JSON.stringify(progress, null, 2);
  } catch (error) {
    console.error('Failed to export user progress:', error);
    throw new Error('Failed to export progress');
  }
}

/**
 * Import user progress data (from backup)
 */
export async function importUserProgress(progressData: string): Promise<UserProgress> {
  try {
    const progress = JSON.parse(progressData) as UserProgress;
    
    // Validate the imported data structure
    if (
      typeof progress.totalScore !== 'number' ||
      typeof progress.hintsUsedTotal !== 'number' ||
      !progress.categoriesCompleted ||
      !progress.bestScores
    ) {
      throw new Error('Invalid progress data format');
    }
    
    // Merge with defaults to ensure all required fields exist
    const validatedProgress: UserProgress = {
      ...DEFAULT_USER_PROGRESS,
      ...progress,
      categoriesCompleted: {
        ...DEFAULT_USER_PROGRESS.categoriesCompleted,
        ...progress.categoriesCompleted,
      },
      bestScores: {
        ...DEFAULT_USER_PROGRESS.bestScores,
        ...progress.bestScores,
      },
    };
    
    await saveUserProgress(validatedProgress);
    return validatedProgress;
  } catch (error) {
    console.error('Failed to import user progress:', error);
    throw new Error('Failed to import progress data');
  }
}