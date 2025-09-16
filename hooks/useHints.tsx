import { useCallback, useMemo } from 'react';
import { calculateHintPenalty, DEFAULT_GAME_CONFIG } from '../data/gameData';
import { useCurrentPuzzle, useGameState } from './useGameState';
import { useProgress } from './useProgress';

/**
 * Hook for managing hint system integration with game state and progress tracking
 */
export function useHints() {
  const { useHint } = useGameState();
  const { puzzle, availableHints, nextHint, hasMoreHints } = useCurrentPuzzle();
  const { state: progressState } = useProgress();

  /**
   * Get hint availability information
   */
  const hintAvailability = useMemo(() => {
    if (!puzzle) {
      return {
        canUseHint: false,
        hintsRemaining: 0,
        totalHints: 0,
        hintsUsed: 0,
      };
    }

    const hintsUsed = availableHints.length;
    const totalHints = puzzle.hints.length;
    const hintsRemaining = totalHints - hintsUsed;

    return {
      canUseHint: hasMoreHints && hintsRemaining > 0,
      hintsRemaining,
      totalHints,
      hintsUsed,
    };
  }, [puzzle, availableHints, hasMoreHints]);

  /**
   * Get hint cost information
   */
  const hintCost = useMemo(() => {
    if (!puzzle) {
      return {
        nextHintCost: 0,
        totalCostSoFar: 0,
        maxPossibleCost: 0,
      };
    }

    const hintsUsed = availableHints.length;
    const nextHintCost = calculateHintPenalty(1, DEFAULT_GAME_CONFIG);
    const totalCostSoFar = calculateHintPenalty(hintsUsed, DEFAULT_GAME_CONFIG);
    const maxPossibleCost = calculateHintPenalty(puzzle.hints.length, DEFAULT_GAME_CONFIG);

    return {
      nextHintCost,
      totalCostSoFar,
      maxPossibleCost,
    };
  }, [puzzle, availableHints]);

  /**
   * Get hint usage statistics from progress
   */
  const hintStats = useMemo(() => {
    const totalHintsUsed = progressState.progress.hintsUsedTotal;
    
    return {
      totalHintsUsed,
      currentSessionHints: availableHints.length,
    };
  }, [progressState.progress.hintsUsedTotal, availableHints.length]);

  /**
   * Use a hint with validation and callbacks
   */
  const useHintWithValidation = useCallback((
    onHintUsed?: (hint: string, hintsUsed: number, cost: number) => void,
    onHintUnavailable?: (reason: string) => void
  ) => {
    // Validate hint availability
    if (!puzzle) {
      onHintUnavailable?.('No puzzle loaded');
      return false;
    }

    if (!hasMoreHints) {
      onHintUnavailable?.('No more hints available');
      return false;
    }

    if (!nextHint) {
      onHintUnavailable?.('Next hint not available');
      return false;
    }

    // Use the hint through game state
    useHint();

    // Calculate costs and usage
    const newHintsUsed = availableHints.length + 1;
    const hintCost = calculateHintPenalty(1, DEFAULT_GAME_CONFIG);

    // Call success callback
    onHintUsed?.(nextHint, newHintsUsed, hintCost);

    return true;
  }, [puzzle, hasMoreHints, nextHint, useHint, availableHints.length]);

  /**
   * Get hint display information
   */
  const hintDisplay = useMemo(() => {
    if (!puzzle) {
      return {
        buttonText: 'No Puzzle',
        buttonSubtext: '',
        isEnabled: false,
        hints: [],
      };
    }

    const hintsUsed = availableHints.length;
    const totalHints = puzzle.hints.length;

    let buttonText: string;
    let buttonSubtext: string;
    let isEnabled: boolean;

    if (!hasMoreHints) {
      buttonText = 'No More Hints';
      buttonSubtext = 'All hints used';
      isEnabled = false;
    } else {
      const hintNumber = hintsUsed + 1;
      buttonText = `Hint ${hintNumber}/${totalHints}`;
      buttonSubtext = `-${hintCost.nextHintCost} points`;
      isEnabled = true;
    }

    return {
      buttonText,
      buttonSubtext,
      isEnabled,
      hints: availableHints.map((hint, index) => ({
        number: index + 1,
        text: hint,
      })),
    };
  }, [puzzle, availableHints, hasMoreHints, hintCost.nextHintCost]);

  /**
   * Check if hints should be available based on puzzle progress
   * This could be extended to implement progressive hint unlocking
   */
  const shouldAllowHints = useMemo(() => {
    if (!puzzle) return false;
    
    // For now, hints are always available if the puzzle has them
    // This could be extended to implement rules like:
    // - Only allow hints after a certain time
    // - Only allow hints after wrong attempts
    // - Limit hints based on difficulty level
    
    return puzzle.hints.length > 0;
  }, [puzzle]);

  /**
   * Get hint recommendation based on current state
   */
  const getHintRecommendation = useCallback(() => {
    if (!puzzle || !shouldAllowHints) {
      return {
        shouldShowHint: false,
        reason: 'Hints not available',
      };
    }

    if (!hasMoreHints) {
      return {
        shouldShowHint: false,
        reason: 'All hints used',
      };
    }

    // Could implement smart hint recommendations here
    // For example, suggest hints after multiple wrong attempts
    
    return {
      shouldShowHint: true,
      reason: 'Hint available',
    };
  }, [puzzle, shouldAllowHints, hasMoreHints]);

  return {
    // Availability information
    availability: hintAvailability,
    cost: hintCost,
    stats: hintStats,
    display: hintDisplay,
    
    // Current hint information
    currentHint: nextHint,
    usedHints: availableHints,
    
    // Actions
    useHint: useHintWithValidation,
    
    // Validation
    shouldAllowHints,
    getRecommendation: getHintRecommendation,
    
    // Raw state for advanced usage
    puzzle,
    hasMoreHints,
  };
}

/**
 * Hook for hint button specific functionality
 */
export function useHintButton() {
  const hints = useHints();
  
  return {
    // Button state
    isEnabled: hints.display.isEnabled,
    buttonText: hints.display.buttonText,
    buttonSubtext: hints.display.buttonSubtext,
    
    // Hint information
    hintsUsed: hints.availability.hintsUsed,
    hintsRemaining: hints.availability.hintsRemaining,
    totalHints: hints.availability.totalHints,
    
    // Cost information
    nextCost: hints.cost.nextHintCost,
    totalCost: hints.cost.totalCostSoFar,
    
    // Actions
    useHint: hints.useHint,
    
    // Display hints
    displayHints: hints.display.hints,
  };
}

/**
 * Hook for hint statistics and analytics
 */
export function useHintAnalytics() {
  const hints = useHints();
  const { state: progressState } = useProgress();
  
  const analytics = useMemo(() => {
    const totalHintsUsed = progressState.progress.hintsUsedTotal;
    const currentSessionHints = hints.availability.hintsUsed;
    
    // Calculate hint usage efficiency
    const totalScore = progressState.progress.totalScore;
    const hintEfficiency = totalScore > 0 ? totalHintsUsed / totalScore : 0;
    
    return {
      totalHintsUsed,
      currentSessionHints,
      hintEfficiency,
      averageHintsPerPuzzle: totalHintsUsed > 0 ? totalHintsUsed / Math.max(1, Object.values(progressState.progress.categoriesCompleted).reduce((a, b) => a + b, 0)) : 0,
    };
  }, [hints.availability.hintsUsed, progressState.progress]);
  
  return analytics;
}

export default useHints;