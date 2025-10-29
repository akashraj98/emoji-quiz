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
      backgroundColor: colors.backgroundSecondary || colors.background,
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
      paddingTop: 30,
      paddingBottom: 40,
      backgroundColor: colors.background,
      borderBottomLeftRadius: 24,
      borderBottomRightRadius: 24,
      shadowColor: colors.text,
      shadowOffset: { width: 0, height: 4 },
      shadowOpacity: 0.1,
      shadowRadius: 8,
      elevation: 4,
    },
    title: {
      fontSize: 36,
      fontWeight: '900',
      color: colors.text,
      textAlign: 'center',
      marginBottom: 12,
      letterSpacing: -0.5,
      textShadowColor: performanceColor + '30',
      textShadowOffset: { width: 0, height: 2 },
      textShadowRadius: 4,
    },
    subtitle: {
      fontSize: 20,
      color: colors.icon,
      textAlign: 'center',
      fontWeight: '600',
      letterSpacing: 0.3,
    },
    performanceContainer: {
      alignItems: 'center',
      marginBottom: 30,
    },
    performanceBadge: {
      paddingVertical: 24,
      paddingHorizontal: 36,
      borderRadius: 24,
      alignItems: 'center',
      borderWidth: 3,
      borderColor: performanceColor + '50',
      backgroundColor: performanceColor + '10',
      shadowColor: performanceColor,
      shadowOffset: { width: 0, height: 6 },
      shadowOpacity: 0.3,
      shadowRadius: 12,
      elevation: 8,
    },
    performanceEmoji: {
      fontSize: 56,
      marginBottom: 12,
      textShadowColor: performanceColor + '40',
      textShadowOffset: { width: 0, height: 2 },
      textShadowRadius: 4,
    },
    performanceLabel: {
      fontSize: 28,
      fontWeight: '900',
      marginBottom: 8,
      letterSpacing: -0.3,
    },
    performanceMessage: {
      fontSize: 18,
      color: colors.icon,
      textAlign: 'center',
      fontWeight: '500',
    },
    scoreSection: {
      marginHorizontal: 20,
      marginBottom: 30,
    },
    mainScoreContainer: {
      backgroundColor: colors.surface || colors.background,
      borderRadius: 24,
      padding: 32,
      alignItems: 'center',
      borderWidth: 3,
      borderColor: colors.tint + '30',
      shadowColor: colors.tint,
      shadowOffset: { width: 0, height: 6 },
      shadowOpacity: 0.2,
      shadowRadius: 12,
      elevation: 8,
    },
    scoreLabel: {
      fontSize: 18,
      color: colors.icon,
      marginBottom: 12,
      fontWeight: '600',
      letterSpacing: 0.3,
    },
    scoreValue: {
      fontSize: 56,
      fontWeight: '900',
      color: colors.tint,
      marginBottom: 8,
      letterSpacing: -1,
      textShadowColor: colors.tint + '30',
      textShadowOffset: { width: 0, height: 2 },
      textShadowRadius: 4,
    },
    scorePercentage: {
      fontSize: 16,
      color: colors.icon,
      fontWeight: '600',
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
      borderRadius: 20,
      padding: 24,
      alignItems: 'center',
      marginBottom: 20,
      shadowColor: colors.tint,
      shadowOffset: {
        width: 0,
        height: 6,
      },
      shadowOpacity: 0.3,
      shadowRadius: 12,
      elevation: 8,
    },
    primaryButtonText: {
      fontSize: 20,
      fontWeight: '900',
      color: 'white',
      marginBottom: 6,
      letterSpacing: 0.3,
    },
    primaryButtonSubtext: {
      fontSize: 16,
      color: 'white',
      opacity: 0.95,
      fontWeight: '600',
    },
    secondaryActions: {
      flexDirection: 'row',
      gap: 12,
    },
    secondaryButton: {
      flex: 1,
      borderRadius: 16,
      padding: 20,
      alignItems: 'center',
      borderWidth: 2,
      backgroundColor: colors.surface || colors.background,
      shadowColor: colors.text,
      shadowOffset: { width: 0, height: 2 },
      shadowOpacity: 0.1,
      shadowRadius: 4,
      elevation: 2,
    },
    secondaryButtonText: {
      fontSize: 17,
      fontWeight: '700',
      letterSpacing: 0.3,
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