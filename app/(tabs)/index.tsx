import { CategoryCard } from '@/components/ui/CategoryCard';
import { DifficultySelector } from '@/components/ui/DifficultySelector';
import { Colors } from '@/constants/theme';
import { Category, Difficulty } from '@/data/types';
import { useColorScheme } from '@/hooks/use-color-scheme';
import { useProgressStats } from '@/hooks/useProgress';
import { router } from 'expo-router';
import React, { useState } from 'react';
import {
  Alert,
  SafeAreaView,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';

export default function CategorySelectionScreen() {
  const colorScheme = useColorScheme();
  const colors = Colors[colorScheme ?? 'light'];
  const progressStats = useProgressStats();
  
  const [selectedCategory, setSelectedCategory] = useState<Category | null>(null);
  const [selectedDifficulty, setSelectedDifficulty] = useState<Difficulty | null>(null);

  const handleCategorySelect = (category: Category) => {
    setSelectedCategory(category);
    // Reset difficulty selection when category changes
    setSelectedDifficulty(null);
  };

  const handleDifficultySelect = (difficulty: Difficulty) => {
    setSelectedDifficulty(difficulty);
  };

  const handleStartGame = () => {
    if (!selectedCategory || !selectedDifficulty) {
      Alert.alert(
        'Selection Required',
        'Please select both a category and difficulty level to start playing.',
        [{ text: 'OK' }]
      );
      return;
    }

    // Navigate to game screen with selected category and difficulty
    router.push({
      pathname: '/game',
      params: {
        category: selectedCategory,
        difficulty: selectedDifficulty,
      },
    });
  };

  const styles = createStyles(colors);

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView 
        style={styles.scrollView}
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        {/* Header Section */}
        <View style={styles.header}>
          <Text style={styles.title}>🎯 Guess the Emoji</Text>
          <Text style={styles.subtitle}>
            Choose a category and difficulty to start playing!
          </Text>
          
          {/* Progress Overview */}
          {!progressStats.isLoading && (
            <View style={styles.progressOverview}>
              <View style={styles.statItem}>
                <Text style={styles.statValue}>{progressStats.totalGamesPlayed}</Text>
                <Text style={styles.statLabel}>Games Played</Text>
              </View>
              <View style={styles.statItem}>
                <Text style={styles.statValue}>{progressStats.averageScore}</Text>
                <Text style={styles.statLabel}>Avg Score</Text>
              </View>
              <View style={styles.statItem}>
                <Text style={styles.statValue}>{progressStats.totalHintsUsed}</Text>
                <Text style={styles.statLabel}>Hints Used</Text>
              </View>
            </View>
          )}
        </View>

        {/* Category Selection */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Select Category</Text>
          <View style={styles.categoryGrid}>
            {Object.values(Category).map((category) => (
              <CategoryCard
                key={category}
                category={category}
                onPress={handleCategorySelect}
                disabled={false}
              />
            ))}
          </View>
        </View>

        {/* Difficulty Selection */}
        {selectedCategory && (
          <View style={styles.section}>
            <DifficultySelector
              selectedDifficulty={selectedDifficulty}
              onDifficultySelect={handleDifficultySelect}
              disabled={false}
            />
          </View>
        )}

        {/* Start Game Button */}
        {selectedCategory && selectedDifficulty && (
          <View style={styles.section}>
            <TouchableOpacity
              style={styles.startButton}
              onPress={handleStartGame}
              activeOpacity={0.8}
            >
              <Text style={styles.startButtonText}>
                🚀 Start Game
              </Text>
              <Text style={styles.startButtonSubtext}>
                {selectedCategory.charAt(0).toUpperCase() + selectedCategory.slice(1)} • {selectedDifficulty.charAt(0).toUpperCase() + selectedDifficulty.slice(1)}
              </Text>
            </TouchableOpacity>
          </View>
        )}

        {/* Selection Hint */}
        {!selectedCategory && (
          <View style={styles.hintContainer}>
            <Text style={styles.hintText}>
              👆 Select a category above to get started
            </Text>
          </View>
        )}

        {selectedCategory && !selectedDifficulty && (
          <View style={styles.hintContainer}>
            <Text style={styles.hintText}>
              🎯 Choose your difficulty level to continue
            </Text>
          </View>
        )}
      </ScrollView>
    </SafeAreaView>
  );
}

function createStyles(colors: typeof Colors.light) {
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
      paddingHorizontal: 20,
      paddingTop: 20,
      paddingBottom: 30,
      alignItems: 'center',
    },
    title: {
      fontSize: 32,
      fontWeight: 'bold',
      color: colors.text,
      textAlign: 'center',
      marginBottom: 8,
    },
    subtitle: {
      fontSize: 16,
      color: colors.icon,
      textAlign: 'center',
      marginBottom: 20,
      lineHeight: 22,
    },
    progressOverview: {
      flexDirection: 'row',
      backgroundColor: colors.tint + '10',
      borderRadius: 16,
      padding: 16,
      gap: 20,
      borderWidth: 1,
      borderColor: colors.tint + '20',
    },
    statItem: {
      flex: 1,
      alignItems: 'center',
    },
    statValue: {
      fontSize: 20,
      fontWeight: 'bold',
      color: colors.tint,
      marginBottom: 4,
    },
    statLabel: {
      fontSize: 12,
      color: colors.icon,
      textAlign: 'center',
    },
    section: {
      paddingHorizontal: 20,
      marginBottom: 30,
    },
    sectionTitle: {
      fontSize: 24,
      fontWeight: '600',
      color: colors.text,
      marginBottom: 20,
      textAlign: 'center',
    },
    categoryGrid: {
      flexDirection: 'row',
      flexWrap: 'wrap',
      justifyContent: 'space-between',
      gap: 16,
    },
    startButton: {
      backgroundColor: colors.tint,
      borderRadius: 16,
      padding: 20,
      alignItems: 'center',
      shadowColor: '#000',
      shadowOffset: {
        width: 0,
        height: 4,
      },
      shadowOpacity: 0.2,
      shadowRadius: 8,
      elevation: 6,
    },
    startButtonText: {
      fontSize: 20,
      fontWeight: 'bold',
      color: 'white',
      marginBottom: 4,
    },
    startButtonSubtext: {
      fontSize: 14,
      color: 'white',
      opacity: 0.9,
    },
    hintContainer: {
      paddingHorizontal: 20,
      alignItems: 'center',
    },
    hintText: {
      fontSize: 16,
      color: colors.icon,
      textAlign: 'center',
      fontStyle: 'italic',
    },
  });
}
