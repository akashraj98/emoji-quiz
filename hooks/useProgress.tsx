import React, { createContext, ReactNode, useContext, useEffect, useReducer } from 'react';
import { Category, UserProgress } from '../data/types';
import {
    checkMilestones,
    clearUserProgress,
    getCategoryProgress,
    getProgressStats,
    loadUserProgress,
    updateUserProgress
} from '../utils/storage';

/**
 * Progress action types
 */
type ProgressAction =
  | { type: 'LOAD_PROGRESS'; payload: UserProgress }
  | { type: 'UPDATE_PROGRESS'; payload: { sessionScore: number; category: Category; hintsUsed: number } }
  | { type: 'CLEAR_PROGRESS' }
  | { type: 'SET_LOADING'; payload: boolean }
  | { type: 'SET_ERROR'; payload: string | null };

/**
 * Progress state interface
 */
interface ProgressState {
  progress: UserProgress;
  isLoading: boolean;
  error: string | null;
}

/**
 * Initial progress state
 */
const initialProgressState: ProgressState = {
  progress: {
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
  },
  isLoading: true,
  error: null,
};

/**
 * Progress reducer function
 */
function progressReducer(state: ProgressState, action: ProgressAction): ProgressState {
  switch (action.type) {
    case 'LOAD_PROGRESS':
      return {
        ...state,
        progress: action.payload,
        isLoading: false,
        error: null,
      };

    case 'UPDATE_PROGRESS':
      // This will be handled asynchronously, so we just update loading state
      return {
        ...state,
        isLoading: true,
        error: null,
      };

    case 'CLEAR_PROGRESS':
      return {
        ...state,
        progress: initialProgressState.progress,
        isLoading: false,
        error: null,
      };

    case 'SET_LOADING':
      return {
        ...state,
        isLoading: action.payload,
      };

    case 'SET_ERROR':
      return {
        ...state,
        error: action.payload,
        isLoading: false,
      };

    default:
      return state;
  }
}

/**
 * Progress context type
 */
interface ProgressContextType {
  state: ProgressState;
  dispatch: React.Dispatch<ProgressAction>;
  // Helper functions
  loadProgress: () => Promise<void>;
  updateProgress: (sessionScore: number, category: Category, hintsUsed: number) => Promise<void>;
  clearProgress: () => Promise<void>;
  getStats: () => ReturnType<typeof getProgressStats>;
  getCategoryStats: (category: Category) => ReturnType<typeof getCategoryProgress>;
  getMilestones: () => ReturnType<typeof checkMilestones>;
}

/**
 * Progress context
 */
const ProgressContext = createContext<ProgressContextType | undefined>(undefined);

/**
 * Progress provider props
 */
interface ProgressProviderProps {
  children: ReactNode;
}

/**
 * Progress context provider component
 */
export function ProgressProvider({ children }: ProgressProviderProps) {
  const [state, dispatch] = useReducer(progressReducer, initialProgressState);

  // Load progress on mount
  useEffect(() => {
    loadProgress();
  }, []);

  // Helper functions
  const loadProgress = async () => {
    try {
      dispatch({ type: 'SET_LOADING', payload: true });
      const progress = await loadUserProgress();
      dispatch({ type: 'LOAD_PROGRESS', payload: progress });
    } catch (error) {
      dispatch({ type: 'SET_ERROR', payload: 'Failed to load progress' });
    }
  };

  const updateProgress = async (sessionScore: number, category: Category, hintsUsed: number) => {
    try {
      dispatch({ type: 'SET_LOADING', payload: true });
      const updatedProgress = await updateUserProgress(sessionScore, category, hintsUsed);
      dispatch({ type: 'LOAD_PROGRESS', payload: updatedProgress });
    } catch (error) {
      dispatch({ type: 'SET_ERROR', payload: 'Failed to update progress' });
    }
  };

  const clearProgress = async () => {
    try {
      dispatch({ type: 'SET_LOADING', payload: true });
      await clearUserProgress();
      dispatch({ type: 'CLEAR_PROGRESS' });
    } catch (error) {
      dispatch({ type: 'SET_ERROR', payload: 'Failed to clear progress' });
    }
  };

  const getStats = () => getProgressStats(state.progress);

  const getCategoryStats = (category: Category) => getCategoryProgress(state.progress, category);

  const getMilestones = () => checkMilestones(state.progress);

  const contextValue: ProgressContextType = {
    state,
    dispatch,
    loadProgress,
    updateProgress,
    clearProgress,
    getStats,
    getCategoryStats,
    getMilestones,
  };

  return (
    <ProgressContext.Provider value={contextValue}>
      {children}
    </ProgressContext.Provider>
  );
}

/**
 * Hook to use progress context
 */
export function useProgress(): ProgressContextType {
  const context = useContext(ProgressContext);
  if (context === undefined) {
    throw new Error('useProgress must be used within a ProgressProvider');
  }
  return context;
}

/**
 * Hook to get progress statistics
 */
export function useProgressStats() {
  const { state, getStats } = useProgress();
  
  return {
    ...getStats(),
    isLoading: state.isLoading,
    error: state.error,
  };
}

/**
 * Hook to get category-specific progress
 */
export function useCategoryProgress(category: Category) {
  const { state, getCategoryStats } = useProgress();
  
  return {
    ...getCategoryStats(category),
    isLoading: state.isLoading,
    error: state.error,
  };
}

/**
 * Hook to get milestone information
 */
export function useMilestones() {
  const { state, getMilestones } = useProgress();
  
  return {
    ...getMilestones(),
    isLoading: state.isLoading,
    error: state.error,
  };
}

/**
 * Hook for progress actions
 */
export function useProgressActions() {
  const { updateProgress, clearProgress, loadProgress } = useProgress();
  
  return {
    updateProgress,
    clearProgress,
    loadProgress,
  };
}