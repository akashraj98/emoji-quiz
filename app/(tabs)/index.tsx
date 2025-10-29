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
    Dimensions,
    FlatList,
    SafeAreaView,
    ScrollView,
    StyleSheet,
    Text,
    TouchableOpacity,
    View,
} from 'react-native';

const { width: screenWidth } = Dimensions.get('window');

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
          <Text style={styles.carouselHint}>← Swipe to explore categories →</Text>
          <FlatList
            data={Object.values(Category)}
            renderItem={({ item: category }) => (
              <CategoryCard
                key={category}
                category={category}
                onPress={handleCategorySelect}
                disabled={false}
                isSelected={selectedCategory === category}
              />
            )}
            keyExtractor={(item) => item}
            horizontal
            showsHorizontalScrollIndicator={false}
            contentContainerStyle={styles.categoryCarousel}
            snapToInterval={screenWidth * 0.8 + 16} // Card width + margin
            snapToAlignment="start"
            decelerationRate="fast"
            ItemSeparatorComponent={() => <View style={{ width: 16 }} />}
            style={styles.categoryFlatList}
          />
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

        {/* Selection Status */}
        {selectedCategory && (
          <View style={styles.selectionStatus}>
            <Text style={styles.selectionText}>
              ✨ Selected: <Text style={styles.selectionCategory}>{selectedCategory.charAt(0).toUpperCase() + selectedCategory.slice(1)}</Text>
            </Text>
          </View>
        )}

        {/* Selection Hint */}
        {!selectedCategory && (
          <View style={styles.hintContainer}>
            <Text style={styles.hintText}>
              👆 Swipe and tap to select a category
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
      backgroundColor: colors.backgroundSecondary || colors.background,
    },
    scrollView: {
      flex: 1,
    },
    scrollContent: {
      paddingBottom: 40,
    },
    header: {
      paddingHorizontal: 20,
      paddingTop: 30,
      paddingBottom: 40,
      alignItems: 'center',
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
      textShadowColor: colors.tint + '20',
      textShadowOffset: { width: 0, height: 2 },
      textShadowRadius: 4,
    },
    subtitle: {
      fontSize: 18,
      color: colors.icon,
      textAlign: 'center',
      marginBottom: 24,
      lineHeight: 24,
      fontWeight: '500',
    },
    progressOverview: {
      flexDirection: 'row',
      backgroundColor: colors.surface || colors.background,
      borderRadius: 20,
      padding: 20,
      gap: 20,
      borderWidth: 2,
      borderColor: colors.tint + '20',
      shadowColor: colors.tint,
      shadowOffset: { width: 0, height: 4 },
      shadowOpacity: 0.1,
      shadowRadius: 8,
      elevation: 4,
    },
    statItem: {
      flex: 1,
      alignItems: 'center',
    },
    statValue: {
      fontSize: 24,
      fontWeight: '900',
      color: colors.tint,
      marginBottom: 6,
      letterSpacing: -0.5,
    },
    statLabel: {
      fontSize: 13,
      color: colors.icon,
      textAlign: 'center',
      fontWeight: '600',
      letterSpacing: 0.3,
    },
    section: {
      paddingHorizontal: 20,
      marginBottom: 32,
    },
    sectionTitle: {
      fontSize: 28,
      fontWeight: '800',
      color: colors.text,
      marginBottom: 12,
      textAlign: 'center',
      letterSpacing: -0.3,
    },
    carouselHint: {
      fontSize: 14,
      color: colors.icon,
      textAlign: 'center',
      marginBottom: 20,
      fontStyle: 'italic',
      opacity: 0.8,
    },
    categoryFlatList: {
      flexGrow: 0,
    },
    categoryCarousel: {
      paddingHorizontal: 20,
      paddingVertical: 10,
    },
    startButton: {
      backgroundColor: colors.tint,
      borderRadius: 20,
      padding: 24,
      alignItems: 'center',
      shadowColor: colors.tint,
      shadowOffset: {
        width: 0,
        height: 6,
      },
      shadowOpacity: 0.3,
      shadowRadius: 12,
      elevation: 8,
      borderWidth: 1,
      borderColor: colors.tint,
    },
    startButtonText: {
      fontSize: 22,
      fontWeight: '900',
      color: 'white',
      marginBottom: 6,
      letterSpacing: 0.5,
    },
    startButtonSubtext: {
      fontSize: 15,
      color: 'white',
      opacity: 0.95,
      fontWeight: '600',
    },
    selectionStatus: {
      paddingHorizontal: 20,
      alignItems: 'center',
      marginBottom: 16,
    },
    selectionText: {
      fontSize: 18,
      color: colors.text,
      textAlign: 'center',
      fontWeight: '600',
    },
    selectionCategory: {
      color: colors.tint,
      fontWeight: '700',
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
