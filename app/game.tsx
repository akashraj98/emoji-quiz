import { EmojiDisplay } from '@/components/game/EmojiDisplay';
import GameFeedback from '@/components/game/GameFeedback';
import { GuessInput } from '@/components/game/GuessInput';
import { HintButton } from '@/components/game/HintButton';
import { ScoreDisplay } from '@/components/game/ScoreDisplay';
import { Colors } from '@/constants/theme';
import { getRandomPuzzle } from '@/data/puzzles';
import { Category, Difficulty } from '@/data/types';
import { useColorScheme } from '@/hooks/use-color-scheme';
import { useGameState } from '@/hooks/useGameState';
import { useProgressActions } from '@/hooks/useProgress';
import { router, useLocalSearchParams } from 'expo-router';
import React, { useCallback, useEffect, useMemo, useState } from 'react';
import {
    Alert,
    SafeAreaView,
    ScrollView,
    StyleSheet,
    Text,
    TouchableOpacity,
    View,
} from 'react-native';

export default function GameScreen() {
  const colorScheme = useColorScheme();
  const colors = Colors[colorScheme ?? 'light'];
  const params = useLocalSearchParams();
  
  // Game state management
  const {
    state,
    initializeGame,
    loadPuzzle,
    submitAnswer,
    useHint,
    nextPuzzle,
    endGame,
  } = useGameState();
  
  // Progress tracking
  const { updateProgress } = useProgressActions();
  
  // Local state for UI feedback
  const [feedback, setFeedback] = useState<{
    type: 'success' | 'error' | null;
    message?: string;
  }>({ type: null });
  
  const [isLoading, setIsLoading] = useState(false);
  const [puzzleQueue, setPuzzleQueue] = useState<string[]>([]);
  const [currentPuzzleIndex, setCurrentPuzzleIndex] = useState(0);

  // Extract category and difficulty from params
  const category = params.category as Category;
  const difficulty = params.difficulty as Difficulty;

  // Initialize game when component mounts
  useEffect(() => {
    if (category && difficulty) {
      initializeGame(category, difficulty);
      loadNextPuzzle(category, difficulty);
    }
  }, [category, difficulty]);

  // Load a new puzzle - memoized to prevent unnecessary re-creation
  const loadNextPuzzle = useCallback(async (cat: Category, diff: Difficulty) => {
    setIsLoading(true);
    try {
      const puzzle = getRandomPuzzle(cat, diff);
      if (puzzle) {
        loadPuzzle(puzzle);
        setCurrentPuzzleIndex(prev => prev + 1);
      } else {
        // No more puzzles available
        Alert.alert(
          'No Puzzles Available',
          'No puzzles found for this category and difficulty combination.',
          [
            {
              text: 'Go Back',
              onPress: () => router.back(),
            },
          ]
        );
      }
    } catch (error) {
      console.error('Error loading puzzle:', error);
      Alert.alert(
        'Error',
        'Failed to load puzzle. Please try again.',
        [
          {
            text: 'Retry',
            onPress: () => loadNextPuzzle(cat, diff),
          },
          {
            text: 'Go Back',
            onPress: () => router.back(),
          },
        ]
      );
    } finally {
      setIsLoading(false);
    }
  }, [loadPuzzle]);

  // Handle answer submission - memoized to prevent re-renders
  const handleAnswerSubmit = useCallback(async (answer: string, isCorrect: boolean) => {
    submitAnswer(answer, isCorrect);
    
    if (isCorrect) {
      setFeedback({
        type: 'success',
        message: '🎉 Correct! Well done!',
      });
      
      // Wait for feedback animation, then load next puzzle
      setTimeout(() => {
        setFeedback({ type: null });
        if (state.puzzlesCompleted + 1 >= 10) {
          // Game complete after 10 puzzles
          handleGameComplete();
        } else {
          nextPuzzle();
          loadNextPuzzle(category, difficulty);
        }
      }, 2000);
    } else {
      setFeedback({
        type: 'error',
        message: '❌ Not quite right. Try again!',
      });
      
      // Clear error feedback after delay
      setTimeout(() => {
        setFeedback({ type: null });
      }, 2000);
    }
  }, [submitAnswer, state.puzzlesCompleted, category, difficulty, nextPuzzle, loadNextPuzzle]);

  // Handle hint usage - memoized for performance
  const handleHintUsed = useCallback((hint: string, hintsUsed: number) => {
    useHint();
    // The hint system will handle displaying the hint
  }, [useHint]);

  // Handle game completion - memoized to prevent unnecessary re-creation
  const handleGameComplete = useCallback(async () => {
    endGame();
    
    // Update progress
    try {
      await updateProgress(state.score, category, state.hintsUsed);
    } catch (error) {
      console.error('Error updating progress:', error);
    }
    
    // Navigate to results screen
    router.push({
      pathname: '/results',
      params: {
        score: state.score.toString(),
        category,
        difficulty,
        puzzlesCompleted: state.puzzlesCompleted.toString(),
        hintsUsed: state.hintsUsed.toString(),
      },
    });
  }, [endGame, updateProgress, state, category, difficulty]);

  // Handle back navigation - memoized for performance
  const handleBackPress = useCallback(() => {
    Alert.alert(
      'Leave Game?',
      'Are you sure you want to leave the current game? Your progress will be lost.',
      [
        {
          text: 'Cancel',
          style: 'cancel',
        },
        {
          text: 'Leave',
          style: 'destructive',
          onPress: () => {
            endGame();
            router.back();
          },
        },
      ]
    );
  }, [endGame]);

  // Memoize styles to prevent recalculation on every render
  const styles = useMemo(() => createStyles(colors), [colors]);

  // Show loading state
  if (isLoading || !state.currentPuzzle) {
    return (
      <SafeAreaView style={styles.container}>
        <View style={styles.loadingContainer}>
          <Text style={styles.loadingText}>Loading puzzle...</Text>
        </View>
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <TouchableOpacity
          style={styles.backButton}
          onPress={handleBackPress}
          accessibilityLabel="Go back to category selection"
        >
          <Text style={styles.backButtonText}>← Back</Text>
        </TouchableOpacity>
        
        <View style={styles.progressContainer}>
          <Text style={styles.progressText}>
            Puzzle {currentPuzzleIndex} of 10
          </Text>
        </View>
      </View>

      <ScrollView 
        style={styles.scrollView}
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        {/* Score Display */}
        <ScoreDisplay
          score={state.score}
          category={state.category}
          difficulty={state.difficulty}
          hintsUsed={state.hintsUsed}
          testID="game-score-display"
        />

        {/* Emoji Display */}
        <EmojiDisplay
          emojis={state.currentPuzzle.emojis}
          testID="game-emoji-display"
        />

        {/* Guess Input */}
        <GuessInput
          correctAnswer={state.currentPuzzle.answer}
          onSubmit={handleAnswerSubmit}
          disabled={feedback.type === 'success'}
          placeholder="What do these emojis represent?"
          testID="game-guess-input"
        />

        {/* Hint Button */}
        <View style={styles.hintContainer}>
          <HintButton
            onHintUsed={handleHintUsed}
            testID="game-hint-button"
          />
        </View>

        {/* Game Instructions */}
        <View style={styles.instructionsContainer}>
          <Text style={styles.instructionsTitle}>How to Play:</Text>
          <Text style={styles.instructionsText}>
            • Look at the emojis and guess what they represent{'\n'}
            • Type your answer in the input field{'\n'}
            • Use hints if you get stuck (costs points){'\n'}
            • Complete 10 puzzles to finish the game
          </Text>
        </View>
      </ScrollView>

      {/* Game Feedback Overlay */}
      <GameFeedback
        type={feedback.type}
        message={feedback.message}
        onAnimationComplete={() => setFeedback({ type: null })}
      />
    </SafeAreaView>
  );
}

function createStyles(colors: typeof Colors.light) {
  return StyleSheet.create({
    container: {
      flex: 1,
      backgroundColor: colors.backgroundSecondary || colors.background,
    },
    header: {
      flexDirection: 'row',
      alignItems: 'center',
      justifyContent: 'space-between',
      paddingHorizontal: 20,
      paddingVertical: 20,
      backgroundColor: colors.background,
      borderBottomWidth: 1,
      borderBottomColor: colors.border,
      shadowColor: colors.text,
      shadowOffset: { width: 0, height: 2 },
      shadowOpacity: 0.05,
      shadowRadius: 4,
      elevation: 2,
    },
    backButton: {
      paddingVertical: 10,
      paddingHorizontal: 16,
      borderRadius: 12,
      backgroundColor: colors.surface || colors.background,
      borderWidth: 1,
      borderColor: colors.border,
      shadowColor: colors.text,
      shadowOffset: { width: 0, height: 1 },
      shadowOpacity: 0.1,
      shadowRadius: 2,
      elevation: 2,
    },
    backButtonText: {
      color: colors.tint,
      fontSize: 16,
      fontWeight: '700',
    },
    progressContainer: {
      flex: 1,
      alignItems: 'center',
    },
    progressText: {
      fontSize: 18,
      fontWeight: '700',
      color: colors.text,
      letterSpacing: 0.5,
    },
    scrollView: {
      flex: 1,
    },
    scrollContent: {
      paddingBottom: 40,
    },
    hintContainer: {
      paddingHorizontal: 20,
      marginVertical: 20,
    },
    instructionsContainer: {
      marginHorizontal: 20,
      marginTop: 20,
      padding: 20,
      backgroundColor: colors.surface || colors.background,
      borderRadius: 16,
      borderWidth: 1,
      borderColor: colors.border,
      shadowColor: colors.text,
      shadowOffset: { width: 0, height: 2 },
      shadowOpacity: 0.05,
      shadowRadius: 4,
      elevation: 2,
    },
    instructionsTitle: {
      fontSize: 18,
      fontWeight: '700',
      color: colors.text,
      marginBottom: 12,
      letterSpacing: 0.3,
    },
    instructionsText: {
      fontSize: 15,
      color: colors.icon,
      lineHeight: 22,
    },
    loadingContainer: {
      flex: 1,
      justifyContent: 'center',
      alignItems: 'center',
    },
    loadingText: {
      fontSize: 18,
      color: colors.text,
      fontWeight: '500',
    },
  });
}