import React, { createContext, ReactNode, useContext, useReducer } from 'react';
import { calculatePuzzleScore, DEFAULT_GAME_CONFIG } from '../data/gameData';
import { Category, Difficulty, GameAction, GameState, Puzzle } from '../data/types';

/**
 * Initial game state
 */
const initialGameState: GameState = {
  currentPuzzle: null,
  score: 0,
  hintsUsed: 0,
  puzzlesCompleted: 0,
  category: Category.MOVIES,
  difficulty: Difficulty.EASY,
  isGameActive: false,
};

/**
 * Game state reducer function
 */
function gameReducer(state: GameState, action: GameAction): GameState {
  switch (action.type) {
    case 'INITIALIZE_GAME':
      return {
        ...initialGameState,
        category: action.payload.category,
        difficulty: action.payload.difficulty,
        isGameActive: true,
      };

    case 'LOAD_PUZZLE':
      return {
        ...state,
        currentPuzzle: action.payload,
        hintsUsed: 0, // Reset hints for new puzzle
      };

    case 'SUBMIT_ANSWER':
      if (!state.currentPuzzle) return state;
      
      if (action.payload.isCorrect) {
        const puzzleScore = calculatePuzzleScore(
          state.difficulty,
          state.hintsUsed,
          DEFAULT_GAME_CONFIG
        );
        
        return {
          ...state,
          score: state.score + puzzleScore,
          puzzlesCompleted: state.puzzlesCompleted + 1,
        };
      }
      
      // If answer is incorrect, just return current state
      return state;

    case 'USE_HINT':
      return {
        ...state,
        hintsUsed: state.hintsUsed + 1,
      };

    case 'NEXT_PUZZLE':
      return {
        ...state,
        currentPuzzle: null,
        hintsUsed: 0,
      };

    case 'END_GAME':
      return {
        ...state,
        isGameActive: false,
        currentPuzzle: null,
      };

    case 'RESET_GAME':
      return {
        ...initialGameState,
        category: state.category,
        difficulty: state.difficulty,
      };

    default:
      return state;
  }
}

/**
 * Game context type
 */
interface GameContextType {
  state: GameState;
  dispatch: React.Dispatch<GameAction>;
  // Helper functions for common actions
  initializeGame: (category: Category, difficulty: Difficulty) => void;
  loadPuzzle: (puzzle: Puzzle) => void;
  submitAnswer: (answer: string, isCorrect: boolean) => void;
  useHint: () => void;
  nextPuzzle: () => void;
  endGame: () => void;
  resetGame: () => void;
}

/**
 * Game context
 */
const GameContext = createContext<GameContextType | undefined>(undefined);

/**
 * Game context provider props
 */
interface GameProviderProps {
  children: ReactNode;
}

/**
 * Game context provider component
 */
export function GameProvider({ children }: GameProviderProps) {
  const [state, dispatch] = useReducer(gameReducer, initialGameState);

  // Helper functions for dispatching actions
  const initializeGame = (category: Category, difficulty: Difficulty) => {
    dispatch({ type: 'INITIALIZE_GAME', payload: { category, difficulty } });
  };

  const loadPuzzle = (puzzle: Puzzle) => {
    dispatch({ type: 'LOAD_PUZZLE', payload: puzzle });
  };

  const submitAnswer = (answer: string, isCorrect: boolean) => {
    dispatch({ type: 'SUBMIT_ANSWER', payload: { answer, isCorrect } });
  };

  const useHint = () => {
    dispatch({ type: 'USE_HINT' });
  };

  const nextPuzzle = () => {
    dispatch({ type: 'NEXT_PUZZLE' });
  };

  const endGame = () => {
    dispatch({ type: 'END_GAME' });
  };

  const resetGame = () => {
    dispatch({ type: 'RESET_GAME' });
  };

  const contextValue: GameContextType = {
    state,
    dispatch,
    initializeGame,
    loadPuzzle,
    submitAnswer,
    useHint,
    nextPuzzle,
    endGame,
    resetGame,
  };

  return (
    <GameContext.Provider value={contextValue}>
      {children}
    </GameContext.Provider>
  );
}

/**
 * Hook to use game context
 */
export function useGameState(): GameContextType {
  const context = useContext(GameContext);
  if (context === undefined) {
    throw new Error('useGameState must be used within a GameProvider');
  }
  return context;
}

/**
 * Hook to get current game status
 */
export function useGameStatus() {
  const { state } = useGameState();
  
  return {
    isGameActive: state.isGameActive,
    hasCurrentPuzzle: state.currentPuzzle !== null,
    canUseHint: state.currentPuzzle !== null && state.hintsUsed < (state.currentPuzzle?.hints.length || 0),
    currentScore: state.score,
    puzzlesCompleted: state.puzzlesCompleted,
    hintsUsed: state.hintsUsed,
    category: state.category,
    difficulty: state.difficulty,
  };
}

/**
 * Hook to get current puzzle information
 */
export function useCurrentPuzzle() {
  const { state } = useGameState();
  
  return {
    puzzle: state.currentPuzzle,
    availableHints: state.currentPuzzle?.hints.slice(0, state.hintsUsed) || [],
    nextHint: state.currentPuzzle?.hints[state.hintsUsed] || null,
    hasMoreHints: state.currentPuzzle ? state.hintsUsed < state.currentPuzzle.hints.length : false,
  };
}