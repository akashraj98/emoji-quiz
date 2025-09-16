import { Colors } from '@/constants/theme';
import { CATEGORY_NAMES, DIFFICULTY_NAMES } from '@/data/gameData';
import { Category, Difficulty } from '@/data/types';
import { useColorScheme } from '@/hooks/use-color-scheme';
import React from 'react';
import { Platform, StyleSheet, Text, View } from 'react-native';

interface ScoreDisplayProps {
  score: number;
  category: Category;
  difficulty: Difficulty;
  hintsUsed?: number;
  testID?: string;
}

export function ScoreDisplay({ 
  score, 
  category, 
  difficulty, 
  hintsUsed = 0,
  testID 
}: ScoreDisplayProps) {
  const colorScheme = useColorScheme();
  const colors = Colors[colorScheme ?? 'light'];

  const dynamicStyles = StyleSheet.create({
    container: {
      backgroundColor: colors.background,
      borderRadius: 12,
      padding: 16,
      marginHorizontal: 20,
      marginVertical: 8,
      // Use boxShadow for web compatibility
      ...(Platform.OS === 'web' ? {
        boxShadow: `0 2px 8px ${colors.text}15`,
      } : {
        shadowColor: colors.text,
        shadowOffset: {
          width: 0,
          height: 2,
        },
        shadowOpacity: 0.1,
        shadowRadius: 4,
        elevation: 3,
      }),
      borderWidth: 1,
      borderColor: colors.icon + '20',
    },
    scoreText: {
      color: colors.text,
    },
    categoryText: {
      color: colors.tint,
    },
    difficultyText: {
      color: colors.text,
    },
    hintsText: {
      color: colors.icon,
    },
  });

  const getDifficultyColor = (diff: Difficulty): string => {
    switch (diff) {
      case Difficulty.EASY:
        return '#22c55e'; // Green
      case Difficulty.MEDIUM:
        return '#f59e0b'; // Orange
      case Difficulty.HARD:
        return '#ef4444'; // Red
      default:
        return colors.text;
    }
  };

  const formatScore = (score: number): string => {
    return score.toLocaleString();
  };

  return (
    <View style={[dynamicStyles.container]} testID={testID}>
      <View style={styles.row}>
        <View style={styles.scoreSection}>
          <Text style={[styles.scoreLabel, dynamicStyles.scoreText]}>Score</Text>
          <Text 
            style={[styles.scoreValue, dynamicStyles.scoreText]}
            testID="score-value"
          >
            {formatScore(score)}
          </Text>
        </View>
        
        <View style={styles.infoSection}>
          <View style={styles.categoryRow}>
            <Text style={[styles.categoryLabel, dynamicStyles.categoryText]}>
              {CATEGORY_NAMES[category]}
            </Text>
            <View style={[styles.difficultyBadge, { backgroundColor: getDifficultyColor(difficulty) + '20' }]}>
              <Text 
                style={[styles.difficultyText, { color: getDifficultyColor(difficulty) }]}
                testID="difficulty-badge"
              >
                {DIFFICULTY_NAMES[difficulty]}
              </Text>
            </View>
          </View>
          
          {hintsUsed > 0 && (
            <Text 
              style={[styles.hintsText, dynamicStyles.hintsText]}
              testID="hints-used"
            >
              💡 {hintsUsed} hint{hintsUsed !== 1 ? 's' : ''} used
            </Text>
          )}
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  scoreSection: {
    alignItems: 'flex-start',
  },
  scoreLabel: {
    fontSize: 14,
    fontWeight: '500',
    marginBottom: 4,
  },
  scoreValue: {
    fontSize: 28,
    fontWeight: 'bold',
  },
  infoSection: {
    alignItems: 'flex-end',
    flex: 1,
    marginLeft: 16,
  },
  categoryRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 4,
  },
  categoryLabel: {
    fontSize: 16,
    fontWeight: '600',
    marginRight: 8,
  },
  difficultyBadge: {
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 8,
  },
  difficultyText: {
    fontSize: 12,
    fontWeight: '600',
    textTransform: 'uppercase',
  },
  hintsText: {
    fontSize: 12,
    fontStyle: 'italic',
  },
});