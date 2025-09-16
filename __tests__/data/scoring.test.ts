import {
    ADVANCED_SCORING,
    BASE_PUZZLE_SCORE,
    calculateCategoryProgress,
    calculateGameScore,
    calculateHintPenalty,
    calculatePuzzleScore,
    calculateStreakBonus,
    DEFAULT_GAME_CONFIG,
    getDifficultyInfo,
    getMaxPuzzleScore,
    getPerformanceRating,
    getScoreBreakdown,
    PERFORMANCE_RATINGS
} from '../../data/gameData';
import { Difficulty } from '../../data/types';

describe('Scoring System', () => {
  describe('calculatePuzzleScore', () => {
    it('should calculate correct score for easy difficulty with no hints', () => {
      const score = calculatePuzzleScore(Difficulty.EASY, 0);
      expect(score).toBe(100); // Base score * 1.0 multiplier
    });

    it('should calculate correct score for medium difficulty with no hints', () => {
      const score = calculatePuzzleScore(Difficulty.MEDIUM, 0);
      expect(score).toBe(150); // Base score * 1.5 multiplier
    });

    it('should calculate correct score for hard difficulty with no hints', () => {
      const score = calculatePuzzleScore(Difficulty.HARD, 0);
      expect(score).toBe(200); // Base score * 2.0 multiplier
    });

    it('should apply hint penalty correctly', () => {
      const scoreNoHints = calculatePuzzleScore(Difficulty.EASY, 0);
      const scoreOneHint = calculatePuzzleScore(Difficulty.EASY, 1);
      const scoreTwoHints = calculatePuzzleScore(Difficulty.EASY, 2);

      expect(scoreOneHint).toBe(scoreNoHints - 10);
      expect(scoreTwoHints).toBe(scoreNoHints - 20);
    });

    it('should not allow negative scores', () => {
      const score = calculatePuzzleScore(Difficulty.EASY, 20); // 20 hints = 200 penalty
      expect(score).toBe(0);
    });

    it('should use custom config when provided', () => {
      const customConfig = {
        ...DEFAULT_GAME_CONFIG,
        scoreMultipliers: {
          [Difficulty.EASY]: 2,
          [Difficulty.MEDIUM]: 3,
          [Difficulty.HARD]: 4
        },
        hintPenalty: 5
      };

      const score = calculatePuzzleScore(Difficulty.EASY, 1, customConfig);
      expect(score).toBe(195); // (100 * 2) - (1 * 5)
    });
  });

  describe('getMaxPuzzleScore', () => {
    it('should return correct maximum scores for each difficulty', () => {
      expect(getMaxPuzzleScore(Difficulty.EASY)).toBe(100);
      expect(getMaxPuzzleScore(Difficulty.MEDIUM)).toBe(150);
      expect(getMaxPuzzleScore(Difficulty.HARD)).toBe(200);
    });

    it('should use custom config when provided', () => {
      const customConfig = {
        ...DEFAULT_GAME_CONFIG,
        scoreMultipliers: {
          [Difficulty.EASY]: 3,
          [Difficulty.MEDIUM]: 4,
          [Difficulty.HARD]: 5
        }
      };

      expect(getMaxPuzzleScore(Difficulty.EASY, customConfig)).toBe(300);
    });
  });

  describe('calculateHintPenalty', () => {
    it('should calculate penalty correctly', () => {
      expect(calculateHintPenalty(0)).toBe(0);
      expect(calculateHintPenalty(1)).toBe(10);
      expect(calculateHintPenalty(3)).toBe(30);
    });

    it('should use custom penalty when provided', () => {
      const customConfig = {
        ...DEFAULT_GAME_CONFIG,
        hintPenalty: 15
      };

      expect(calculateHintPenalty(2, customConfig)).toBe(30);
    });
  });

  describe('calculateStreakBonus', () => {
    it('should calculate streak bonus correctly', () => {
      const baseScore = 100;
      
      expect(calculateStreakBonus(0, baseScore)).toBe(0);
      expect(calculateStreakBonus(1, baseScore)).toBe(10); // 10% of 100
      expect(calculateStreakBonus(2, baseScore)).toBe(20); // 20% of 100
      expect(calculateStreakBonus(3, baseScore)).toBe(30); // 30% of 100
    });

    it('should cap streak bonus at maximum', () => {
      const baseScore = 100;
      const maxStreak = ADVANCED_SCORING.streakBonus.maxStreak;
      
      const maxBonus = calculateStreakBonus(maxStreak, baseScore);
      const overMaxBonus = calculateStreakBonus(maxStreak + 2, baseScore);
      
      expect(maxBonus).toBe(overMaxBonus);
      expect(maxBonus).toBe(50); // 50% of 100 (max 5 streak * 10%)
    });
  });

  describe('calculateGameScore', () => {
    it('should sum puzzle scores correctly', () => {
      const puzzleScores = [100, 150, 200];
      const totalScore = calculateGameScore(puzzleScores);
      
      expect(totalScore).toBe(450);
    });

    it('should add perfect game bonuses', () => {
      const puzzleScores = [100, 150];
      const baseTotal = calculateGameScore(puzzleScores);
      
      const withNoHintsBonus = calculateGameScore(puzzleScores, { noHints: true, allCorrect: false });
      const withAllCorrectBonus = calculateGameScore(puzzleScores, { noHints: false, allCorrect: true });
      const withBothBonuses = calculateGameScore(puzzleScores, { noHints: true, allCorrect: true });
      
      expect(withNoHintsBonus).toBe(baseTotal + ADVANCED_SCORING.perfectGameBonus.noHints);
      expect(withAllCorrectBonus).toBe(baseTotal + ADVANCED_SCORING.perfectGameBonus.allCorrect);
      expect(withBothBonuses).toBe(baseTotal + ADVANCED_SCORING.perfectGameBonus.noHints + ADVANCED_SCORING.perfectGameBonus.allCorrect);
    });
  });

  describe('getScoreBreakdown', () => {
    it('should provide detailed score breakdown', () => {
      const breakdown = getScoreBreakdown(Difficulty.MEDIUM, 2, 3);
      
      expect(breakdown.baseScore).toBe(BASE_PUZZLE_SCORE);
      expect(breakdown.difficultyMultiplier).toBe(1.5);
      expect(breakdown.difficultyBonus).toBe(50); // (150 - 100)
      expect(breakdown.hintPenalty).toBe(20); // 2 hints * 10
      expect(breakdown.streakBonus).toBe(45); // 30% of 150
      expect(breakdown.finalScore).toBe(175); // 150 - 20 + 45
    });

    it('should handle zero streak correctly', () => {
      const breakdown = getScoreBreakdown(Difficulty.EASY, 1, 0);
      
      expect(breakdown.streakBonus).toBe(0);
      expect(breakdown.finalScore).toBe(90); // 100 - 10 + 0
    });

    it('should not allow negative final scores', () => {
      const breakdown = getScoreBreakdown(Difficulty.EASY, 15, 0); // High hint penalty
      
      expect(breakdown.finalScore).toBe(0);
    });
  });

  describe('getPerformanceRating', () => {
    it('should return correct ratings based on percentage', () => {
      expect(getPerformanceRating(95, 100)).toBe('excellent'); // 95%
      expect(getPerformanceRating(80, 100)).toBe('good'); // 80%
      expect(getPerformanceRating(60, 100)).toBe('fair'); // 60%
      expect(getPerformanceRating(40, 100)).toBe('poor'); // 40%
    });

    it('should handle edge cases correctly', () => {
      expect(getPerformanceRating(90, 100)).toBe('excellent'); // Exactly 90%
      expect(getPerformanceRating(75, 100)).toBe('good'); // Exactly 75%
      expect(getPerformanceRating(50, 100)).toBe('fair'); // Exactly 50%
      expect(getPerformanceRating(0, 100)).toBe('poor'); // 0%
    });

    it('should handle zero max score gracefully', () => {
      expect(getPerformanceRating(0, 0)).toBe('poor'); // Avoid division by zero
    });
  });

  describe('calculateCategoryProgress', () => {
    it('should calculate progress percentage correctly', () => {
      expect(calculateCategoryProgress(5, 10)).toBe(50);
      expect(calculateCategoryProgress(7, 10)).toBe(70);
      expect(calculateCategoryProgress(10, 10)).toBe(100);
      expect(calculateCategoryProgress(0, 10)).toBe(0);
    });

    it('should handle edge cases', () => {
      expect(calculateCategoryProgress(0, 0)).toBe(0);
      expect(calculateCategoryProgress(5, 0)).toBe(0);
    });

    it('should round to nearest integer', () => {
      expect(calculateCategoryProgress(1, 3)).toBe(33); // 33.33... rounded
      expect(calculateCategoryProgress(2, 3)).toBe(67); // 66.66... rounded
    });
  });

  describe('getDifficultyInfo', () => {
    it('should return correct info for each difficulty', () => {
      const easyInfo = getDifficultyInfo(Difficulty.EASY);
      const mediumInfo = getDifficultyInfo(Difficulty.MEDIUM);
      const hardInfo = getDifficultyInfo(Difficulty.HARD);

      expect(easyInfo.name).toBe('Easy');
      expect(easyInfo.multiplier).toBe(1);
      expect(easyInfo.maxScore).toBe(100);
      expect(easyInfo.emoji).toBe('😊');

      expect(mediumInfo.name).toBe('Medium');
      expect(mediumInfo.multiplier).toBe(1.5);
      expect(mediumInfo.maxScore).toBe(150);
      expect(mediumInfo.emoji).toBe('🤔');

      expect(hardInfo.name).toBe('Hard');
      expect(hardInfo.multiplier).toBe(2);
      expect(hardInfo.maxScore).toBe(200);
      expect(hardInfo.emoji).toBe('🧠');
    });

    it('should include description for each difficulty', () => {
      const easyInfo = getDifficultyInfo(Difficulty.EASY);
      const mediumInfo = getDifficultyInfo(Difficulty.MEDIUM);
      const hardInfo = getDifficultyInfo(Difficulty.HARD);

      expect(easyInfo.description).toBeTruthy();
      expect(mediumInfo.description).toBeTruthy();
      expect(hardInfo.description).toBeTruthy();
    });
  });

  describe('PERFORMANCE_RATINGS constants', () => {
    it('should have all required rating levels', () => {
      expect(PERFORMANCE_RATINGS).toHaveProperty('excellent');
      expect(PERFORMANCE_RATINGS).toHaveProperty('good');
      expect(PERFORMANCE_RATINGS).toHaveProperty('fair');
      expect(PERFORMANCE_RATINGS).toHaveProperty('poor');
    });

    it('should have complete information for each rating', () => {
      Object.values(PERFORMANCE_RATINGS).forEach(rating => {
        expect(rating).toHaveProperty('label');
        expect(rating).toHaveProperty('emoji');
        expect(rating).toHaveProperty('color');
        expect(rating).toHaveProperty('message');
        
        expect(typeof rating.label).toBe('string');
        expect(typeof rating.emoji).toBe('string');
        expect(typeof rating.color).toBe('string');
        expect(typeof rating.message).toBe('string');
      });
    });
  });

  describe('ADVANCED_SCORING constants', () => {
    it('should have all required scoring configurations', () => {
      expect(ADVANCED_SCORING).toHaveProperty('timeBonus');
      expect(ADVANCED_SCORING).toHaveProperty('streakBonus');
      expect(ADVANCED_SCORING).toHaveProperty('perfectGameBonus');
    });

    it('should have valid numeric values', () => {
      expect(typeof ADVANCED_SCORING.streakBonus.multiplier).toBe('number');
      expect(typeof ADVANCED_SCORING.streakBonus.maxStreak).toBe('number');
      expect(typeof ADVANCED_SCORING.perfectGameBonus.noHints).toBe('number');
      expect(typeof ADVANCED_SCORING.perfectGameBonus.allCorrect).toBe('number');
      
      expect(ADVANCED_SCORING.streakBonus.multiplier).toBeGreaterThan(0);
      expect(ADVANCED_SCORING.streakBonus.maxStreak).toBeGreaterThan(0);
    });
  });

  describe('Integration tests', () => {
    it('should handle complete game scoring workflow', () => {
      // Simulate a complete game with mixed performance
      const puzzleResults = [
        { difficulty: Difficulty.EASY, hintsUsed: 0, streak: 1 },
        { difficulty: Difficulty.EASY, hintsUsed: 1, streak: 2 },
        { difficulty: Difficulty.MEDIUM, hintsUsed: 0, streak: 3 },
        { difficulty: Difficulty.MEDIUM, hintsUsed: 2, streak: 0 }, // Streak broken
        { difficulty: Difficulty.HARD, hintsUsed: 1, streak: 1 }
      ];

      const puzzleScores = puzzleResults.map(result => {
        const breakdown = getScoreBreakdown(result.difficulty, result.hintsUsed, result.streak);
        return breakdown.finalScore;
      });

      const totalScore = calculateGameScore(puzzleScores);
      const maxPossibleScore = puzzleResults.reduce((sum, result) => {
        return sum + getMaxPuzzleScore(result.difficulty);
      }, 0);

      const rating = getPerformanceRating(totalScore, maxPossibleScore);

      expect(totalScore).toBeGreaterThan(0);
      // Note: Total score can exceed max possible due to streak bonuses
      expect(totalScore).toBeGreaterThanOrEqual(0);
      expect(['excellent', 'good', 'fair', 'poor']).toContain(rating);
    });

    it('should maintain scoring consistency across different scenarios', () => {
      // Same difficulty and hints should always give same base score
      const score1 = calculatePuzzleScore(Difficulty.MEDIUM, 2);
      const score2 = calculatePuzzleScore(Difficulty.MEDIUM, 2);
      
      expect(score1).toBe(score2);

      // Higher difficulty should give higher base score (before penalties)
      const easyScore = getMaxPuzzleScore(Difficulty.EASY);
      const hardScore = getMaxPuzzleScore(Difficulty.HARD);
      
      expect(hardScore).toBeGreaterThan(easyScore);
    });
  });
});