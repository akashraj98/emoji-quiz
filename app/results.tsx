import { Colors } from '@/constants/theme';
import {
    CATEGORY_NAMES,
    DIFFICULTY_NAMES,
    getMaxPuzzleScore,
    getPerformanceRating,
    PERFORMANCE_RATINGS
} from '@/data/gameData';
import { Category, Difficulty } from '@/data/types';
import { useColorScheme } from '@/hooks/use-color-scheme';
import { router, useLocalSearchParams } from 'expo-router';
import React from 'react';
import {
    SafeAreaView,
    ScrollView,
    StyleSheet,
    Text,
    TouchableOpacity,
    View,
} from 'react-native';

export default function ResultsScreen() {
  const colorScheme = useColorScheme();
  const colors = Colors[colorScheme ?? 'light'];
  const params = useLocalSearchParams();

  // Extract results from params
  const score = parseInt(params.score as string) || 0;
  const category = params.category as Category;
  const difficulty = params.difficulty as Difficulty;
  const puzzlesCompleted = parseInt(params.puzzlesCompleted as string) || 0;
  const hintsUsed = parseInt(params.hintsUsed as string) || 0;

  // Calculate performance metrics
  const maxPossibleScore = getMaxPuzzleScore(difficulty) * puzzlesCompleted;
  const performanceRating = getPerformanceRating(score, maxPossibleScore);
  const performanceInfo = PERFORMANCE_RATINGS[performanceRating];
  const scorePercentage = maxPossibleScore > 0 ? Math.round((score / maxPossibleScore) * 100) : 0;
  const averageScorePerPuzzle = puzzlesCompleted > 0 ? Math.round(score / puzzlesCompleted) : 0;

  // Handle replay same category/difficulty
  const handleReplay = () => {
    router.push({
      pathname: '/game',
      params: {
        category,
        difficulty,
      },
    });
  };

  // Handle return to category selection
  const handleBackToCategories = () => {
    router.push('/');
  };

  // Handle try different difficulty
  const handleTryDifferent = () => {
    router.back();
  };

  const styles = createStyles(colors, performanceInfo.color);

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView 
        style={styles.scrollView}
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        {/* Header */}
        <View style={styles.header}>
          <Text style={styles.title}>🎉 Game Complete!</Text>
          <Text style={styles.subtitle}>
            {CATEGORY_NAMES[category]} • {DIFFICULTY_NAMES[difficulty]}
          </Text>
        </View>

        {/* Performance Badge */}
        <View style={styles.performanceContainer}>
          <View style={[styles.performanceBadge, { backgroundColor: performanceInfo.color + '20' }]}>
            <Text style={styles.performanceEmoji}>{performanceInfo.emoji}</Text>
            <Text style={[styles.performanceLabel, { color: performanceInfo.color }]}>
              {performanceInfo.label}
            </Text>
            <Text style={styles.performanceMessage}>
              {performanceInfo.message}
            </Text>
          </View>
        </View>

        {/* Score Summary */}
        <View style={styles.scoreSection}>
          <View style={styles.mainScoreContainer}>
            <Text style={styles.scoreLabel}>Final Score</Text>
            <Text style={styles.scoreValue}>{score.toLocaleString()}</Text>
            <Text style={styles.scorePercentage}>
              {scorePercentage}% of maximum possible
            </Text>
          </View>
        </View>

        {/* Detailed Statistics */}
        <View style={styles.statsSection}>
          <Text style={styles.statsTitle}>Game Statistics</Text>
          
          <View style={styles.statsGrid}>
            <View style={styles.statItem}>
              <Text style={styles.statValue}>{puzzlesCompleted}</Text>
              <Text style={styles.statLabel}>Puzzles Completed</Text>
            </View>
            
            <View style={styles.statItem}>
              <Text style={styles.statValue}>{averageScorePerPuzzle}</Text>
              <Text style={styles.statLabel}>Avg Score/Puzzle</Text>
            </View>
            
            <View style={styles.statItem}>
              <Text style={styles.statValue}>{hintsUsed}</Text>
              <Text style={styles.statLabel}>Hints Used</Text>
            </View>
            
            <View style={styles.statItem}>
              <Text style={styles.statValue}>{maxPossibleScore.toLocaleString()}</Text>
              <Text style={styles.statLabel}>Max Possible</Text>
            </View>
          </View>
        </View>

        {/* Performance Breakdown */}
        <View style={styles.breakdownSection}>
          <Text style={styles.breakdownTitle}>Performance Breakdown</Text>
          
          <View style={styles.breakdownItem}>
            <Text style={styles.breakdownLabel}>Accuracy</Text>
            <View style={styles.progressBar}>
              <View 
                style={[
                  styles.progressFill, 
                  { 
                    width: `${scorePercentage}%`,
                    backgroundColor: performanceInfo.color 
                  }
                ]} 
              />
            </View>
            <Text style={styles.breakdownValue}>{scorePercentage}%</Text>
          </View>
          
          <View style={styles.breakdownItem}>
            <Text style={styles.breakdownLabel}>Efficiency</Text>
            <View style={styles.progressBar}>
              <View 
                style={[
                  styles.progressFill, 
                  { 
                    width: `${Math.max(0, 100 - (hintsUsed * 10))}%`,
                    backgroundColor: colors.tint 
                  }
                ]} 
              />
            </View>
            <Text style={styles.breakdownValue}>
              {Math.max(0, 100 - (hintsUsed * 10))}%
            </Text>
          </View>
        </View>

        {/* Action Buttons */}
        <View style={styles.actionsSection}>
          <TouchableOpacity
            style={[styles.primaryButton, { backgroundColor: colors.tint }]}
            onPress={handleReplay}
            activeOpacity={0.8}
          >
            <Text style={styles.primaryButtonText}>
              🔄 Play Again
            </Text>
            <Text style={styles.primaryButtonSubtext}>
              Same category and difficulty
            </Text>
          </TouchableOpacity>

          <View style={styles.secondaryActions}>
            <TouchableOpacity
              style={[styles.secondaryButton, { borderColor: colors.tint }]}
              onPress={handleTryDifferent}
              activeOpacity={0.8}
            >
              <Text style={[styles.secondaryButtonText, { color: colors.tint }]}>
                🎯 Try Different
              </Text>
            </TouchableOpacity>

            <TouchableOpacity
              style={[styles.secondaryButton, { borderColor: colors.icon }]}
              onPress={handleBackToCategories}
              activeOpacity={0.8}
            >
              <Text style={[styles.secondaryButtonText, { color: colors.icon }]}>
                🏠 Home
              </Text>
            </TouchableOpacity>
          </View>
        </View>

        {/* Encouragement Message */}
        <View style={styles.encouragementContainer}>
          {scorePercentage >= 80 ? (
            <Text style={styles.encouragementText}>
              🌟 Excellent work! You're a true emoji puzzle master!
            </Text>
          ) : scorePercentage >= 60 ? (
            <Text style={styles.encouragementText}>
              👍 Great job! Keep practicing to improve your score!
            </Text>
          ) : (
            <Text style={styles.encouragementText}>
              💪 Don't give up! Every puzzle makes you better!
            </Text>
          )}
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

function createStyles(colors: typeof Colors.light, performanceColor: string) {
  return StyleSheet.create({
    container: {
      flex: 1,
      backgroundColor: colors.background,
    },
    scrollView: {
      flex: 1,
    },
    scrollContent: {
      paddingBottom: 40,
    },
    header: {
      alignItems: 'center',
      paddingHorizontal: 20,
      paddingTop: 20,
      paddingBottom: 30,
    },
    title: {
      fontSize: 32,
      fontWeight: 'bold',
      color: colors.text,
      textAlign: 'center',
      marginBottom: 8,
    },
    subtitle: {
      fontSize: 18,
      color: colors.icon,
      textAlign: 'center',
    },
    performanceContainer: {
      alignItems: 'center',
      marginBottom: 30,
    },
    performanceBadge: {
      paddingVertical: 20,
      paddingHorizontal: 30,
      borderRadius: 20,
      alignItems: 'center',
      borderWidth: 2,
      borderColor: performanceColor + '40',
    },
    performanceEmoji: {
      fontSize: 48,
      marginBottom: 8,
    },
    performanceLabel: {
      fontSize: 24,
      fontWeight: 'bold',
      marginBottom: 4,
    },
    performanceMessage: {
      fontSize: 16,
      color: colors.icon,
      textAlign: 'center',
    },
    scoreSection: {
      marginHorizontal: 20,
      marginBottom: 30,
    },
    mainScoreContainer: {
      backgroundColor: colors.tint + '10',
      borderRadius: 16,
      padding: 24,
      alignItems: 'center',
      borderWidth: 2,
      borderColor: colors.tint + '30',
    },
    scoreLabel: {
      fontSize: 16,
      color: colors.icon,
      marginBottom: 8,
    },
    scoreValue: {
      fontSize: 48,
      fontWeight: 'bold',
      color: colors.tint,
      marginBottom: 4,
    },
    scorePercentage: {
      fontSize: 14,
      color: colors.icon,
    },
    statsSection: {
      marginHorizontal: 20,
      marginBottom: 30,
    },
    statsTitle: {
      fontSize: 20,
      fontWeight: '600',
      color: colors.text,
      marginBottom: 16,
      textAlign: 'center',
    },
    statsGrid: {
      flexDirection: 'row',
      flexWrap: 'wrap',
      justifyContent: 'space-between',
      gap: 12,
    },
    statItem: {
      backgroundColor: colors.background,
      borderRadius: 12,
      padding: 16,
      alignItems: 'center',
      width: '48%',
      borderWidth: 1,
      borderColor: colors.icon + '20',
    },
    statValue: {
      fontSize: 24,
      fontWeight: 'bold',
      color: colors.text,
      marginBottom: 4,
    },
    statLabel: {
      fontSize: 12,
      color: colors.icon,
      textAlign: 'center',
    },
    breakdownSection: {
      marginHorizontal: 20,
      marginBottom: 30,
    },
    breakdownTitle: {
      fontSize: 20,
      fontWeight: '600',
      color: colors.text,
      marginBottom: 16,
      textAlign: 'center',
    },
    breakdownItem: {
      flexDirection: 'row',
      alignItems: 'center',
      marginBottom: 12,
      gap: 12,
    },
    breakdownLabel: {
      fontSize: 14,
      color: colors.text,
      fontWeight: '500',
      width: 80,
    },
    progressBar: {
      flex: 1,
      height: 8,
      backgroundColor: colors.icon + '20',
      borderRadius: 4,
      overflow: 'hidden',
    },
    progressFill: {
      height: '100%',
      borderRadius: 4,
    },
    breakdownValue: {
      fontSize: 14,
      color: colors.text,
      fontWeight: '600',
      width: 40,
      textAlign: 'right',
    },
    actionsSection: {
      marginHorizontal: 20,
      marginBottom: 30,
    },
    primaryButton: {
      borderRadius: 16,
      padding: 20,
      alignItems: 'center',
      marginBottom: 16,
      shadowColor: '#000',
      shadowOffset: {
        width: 0,
        height: 4,
      },
      shadowOpacity: 0.2,
      shadowRadius: 8,
      elevation: 6,
    },
    primaryButtonText: {
      fontSize: 18,
      fontWeight: 'bold',
      color: 'white',
      marginBottom: 4,
    },
    primaryButtonSubtext: {
      fontSize: 14,
      color: 'white',
      opacity: 0.9,
    },
    secondaryActions: {
      flexDirection: 'row',
      gap: 12,
    },
    secondaryButton: {
      flex: 1,
      borderRadius: 12,
      padding: 16,
      alignItems: 'center',
      borderWidth: 2,
      backgroundColor: colors.background,
    },
    secondaryButtonText: {
      fontSize: 16,
      fontWeight: '600',
    },
    encouragementContainer: {
      marginHorizontal: 20,
      padding: 16,
      backgroundColor: colors.icon + '05',
      borderRadius: 12,
      alignItems: 'center',
    },
    encouragementText: {
      fontSize: 16,
      color: colors.text,
      textAlign: 'center',
      lineHeight: 22,
    },
  });
}