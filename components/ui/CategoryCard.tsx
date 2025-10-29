import React from 'react';
import {
  Dimensions,
  Platform,
  StyleSheet,
  Text,
  TouchableOpacity,
  View
} from 'react-native';
import { Colors, Shadows } from '../../constants/theme';
import { CATEGORY_EMOJIS, CATEGORY_NAMES } from '../../data/gameData';
import { Category } from '../../data/types';
import { useColorScheme } from '../../hooks/use-color-scheme';
import { useCategoryProgress } from '../../hooks/useProgress';

interface CategoryCardProps {
  category: Category;
  onPress: (category: Category) => void;
  disabled?: boolean;
  isSelected?: boolean;
}

const { width: screenWidth, height: screenHeight } = Dimensions.get('window');

// Responsive card width calculation for carousel
const getCardWidth = () => {
  return screenWidth * 0.8; // 80% of screen width for carousel cards
};

const cardWidth = getCardWidth();

export const CategoryCard = React.memo(function CategoryCard({ category, onPress, disabled = false, isSelected = false }: CategoryCardProps) {
  const colorScheme = useColorScheme();
  const colors = Colors[colorScheme ?? 'light'];
  const categoryProgress = useCategoryProgress(category);
  
  const categoryName = CATEGORY_NAMES[category];
  const categoryEmojis = CATEGORY_EMOJIS[category];
  
  // Calculate completion percentage based on games played
  // Assuming 10 games per category as per the design document
  const totalGamesInCategory = 10;
  const progressPercentage = Math.min(100, Math.round((categoryProgress.gamesPlayed / totalGamesInCategory) * 100));
  const bestScore = categoryProgress.bestScore || 0;
  
  const handlePress = () => {
    if (!disabled) {
      onPress(category);
    }
  };

  // Create comprehensive accessibility label
  const getAccessibilityLabel = () => {
    const statusText = progressPercentage === 100 ? 'completed' : 
                      progressPercentage > 0 ? 'in progress' : 'new';
    const scoreText = bestScore > 0 ? `, best score ${bestScore}` : '';
    return `${categoryName} category, ${progressPercentage}% complete, ${statusText}${scoreText}`;
  };

  const getAccessibilityHint = () => {
    if (disabled) return 'This category is currently disabled';
    return `Double tap to select ${categoryName} category and choose difficulty level`;
  };

  const styles = createStyles(colors, disabled, isSelected);

  return (
    <TouchableOpacity
      style={styles.container}
      onPress={handlePress}
      disabled={disabled}
      activeOpacity={0.8}
      accessible={true}
      accessibilityRole="button"
      accessibilityLabel={getAccessibilityLabel()}
      accessibilityHint={getAccessibilityHint()}
      accessibilityState={{ disabled }}
    >
      <View style={styles.content}>
        {/* Category Emojis */}
        <View 
          style={styles.emojiContainer}
          accessible={false} // Let parent handle accessibility
        >
          {categoryEmojis.map((emoji, index) => (
            <Text 
              key={index} 
              style={styles.emoji}
              accessible={false}
              allowFontScaling={true}
              adjustsFontSizeToFit={Platform.OS === 'ios'}
            >
              {emoji}
            </Text>
          ))}
        </View>
        
        {/* Category Name */}
        <View style={styles.categoryNameContainer}>
          <Text 
            style={styles.categoryName}
            accessible={false}
            allowFontScaling={true}
            numberOfLines={2}
            adjustsFontSizeToFit={Platform.OS === 'ios'}
          >
            {categoryName}
          </Text>
          {isSelected && (
            <View style={styles.selectedIndicator}>
              <Text style={styles.selectedIcon}>✓</Text>
            </View>
          )}
        </View>
        
        {/* Progress Section */}
        <View style={styles.progressSection}>
          {/* Progress Bar */}
          <View style={styles.progressBarContainer}>
            <View style={styles.progressBarBackground}>
              <View 
                style={[
                  styles.progressBarFill,
                  { width: `${progressPercentage}%` }
                ]}
              />
            </View>
            <Text style={styles.progressText}>{progressPercentage}%</Text>
          </View>
          
          {/* Best Score */}
          {bestScore > 0 && (
            <View style={styles.scoreContainer}>
              <Text style={styles.scoreLabel}>Best:</Text>
              <Text style={styles.scoreValue}>{bestScore}</Text>
            </View>
          )}
        </View>
        
        {/* Status Indicator */}
        <View style={styles.statusContainer}>
          {progressPercentage === 100 ? (
            <View style={styles.completedBadge}>
              <Text style={styles.completedText}>✓ Complete</Text>
            </View>
          ) : progressPercentage > 0 ? (
            <View style={styles.inProgressBadge}>
              <Text style={styles.inProgressText}>In Progress</Text>
            </View>
          ) : (
            <View style={styles.newBadge}>
              <Text style={styles.newText}>New</Text>
            </View>
          )}
        </View>
      </View>
    </TouchableOpacity>
  );
});

function createStyles(colors: typeof Colors.light, disabled: boolean, isSelected: boolean) {
  return StyleSheet.create({
    container: {
      width: cardWidth,
      backgroundColor: isSelected ? colors.tint + '15' : colors.background,
      borderRadius: 20,
      padding: 20,
      marginBottom: 16,
      ...Shadows.medium,
      borderWidth: isSelected ? 3 : 1,
      borderColor: isSelected ? colors.tint : colors.border,
      opacity: disabled ? 0.6 : 1,
      // Add subtle gradient-like effect with multiple backgrounds
      ...(Platform.OS === 'ios' && {
        shadowColor: isSelected ? colors.tint : colors.text,
        shadowOpacity: isSelected ? 0.3 : 0.1,
      }),
      // Enhanced shadow for selected state
      ...(isSelected && {
        shadowColor: colors.tint,
        shadowOffset: { width: 0, height: 8 },
        shadowOpacity: 0.4,
        shadowRadius: 16,
        elevation: 12,
        transform: [{ scale: 1.02 }], // Slightly larger when selected
      }),
    },
    content: {
      alignItems: 'center',
    },
    emojiContainer: {
      flexDirection: 'row',
      justifyContent: 'center',
      marginBottom: 12,
      gap: 4,
    },
    emoji: {
      fontSize: 28,
      textShadowColor: colors.tint + '20',
      textShadowOffset: { width: 0, height: 1 },
      textShadowRadius: 2,
    },
    categoryNameContainer: {
      flexDirection: 'row',
      alignItems: 'center',
      justifyContent: 'center',
      marginBottom: 16,
      minHeight: 28,
    },
    categoryName: {
      fontSize: 20,
      fontWeight: '700',
      color: isSelected ? colors.tint : colors.text,
      textAlign: 'center',
      letterSpacing: 0.5,
      flex: 1,
    },
    selectedIndicator: {
      position: 'absolute',
      right: -8,
      top: -8,
      backgroundColor: colors.tint,
      borderRadius: 12,
      width: 24,
      height: 24,
      justifyContent: 'center',
      alignItems: 'center',
      shadowColor: colors.tint,
      shadowOffset: { width: 0, height: 2 },
      shadowOpacity: 0.3,
      shadowRadius: 4,
      elevation: 4,
    },
    selectedIcon: {
      color: 'white',
      fontSize: 14,
      fontWeight: '900',
    },
    progressSection: {
      width: '100%',
      marginBottom: 12,
    },
    progressBarContainer: {
      flexDirection: 'row',
      alignItems: 'center',
      marginBottom: 8,
      gap: 8,
    },
    progressBarBackground: {
      flex: 1,
      height: 6,
      backgroundColor: colors.icon + '30',
      borderRadius: 3,
      overflow: 'hidden',
    },
    progressBarFill: {
      height: '100%',
      backgroundColor: colors.tint,
      borderRadius: 3,
      shadowColor: colors.tint,
      shadowOffset: { width: 0, height: 1 },
      shadowOpacity: 0.3,
      shadowRadius: 2,
      elevation: 2,
    },
    progressText: {
      fontSize: 12,
      color: colors.icon,
      fontWeight: '500',
      minWidth: 32,
      textAlign: 'right',
    },
    scoreContainer: {
      flexDirection: 'row',
      justifyContent: 'center',
      alignItems: 'center',
      gap: 4,
    },
    scoreLabel: {
      fontSize: 12,
      color: colors.icon,
    },
    scoreValue: {
      fontSize: 12,
      fontWeight: '600',
      color: colors.text,
    },
    statusContainer: {
      width: '100%',
      alignItems: 'center',
    },
    completedBadge: {
      backgroundColor: colors.success,
      paddingHorizontal: 10,
      paddingVertical: 6,
      borderRadius: 16,
      ...Shadows.small,
    },
    completedText: {
      color: 'white',
      fontSize: 11,
      fontWeight: '700',
      letterSpacing: 0.3,
    },
    inProgressBadge: {
      backgroundColor: colors.warning,
      paddingHorizontal: 10,
      paddingVertical: 6,
      borderRadius: 16,
      ...Shadows.small,
    },
    inProgressText: {
      color: 'white',
      fontSize: 11,
      fontWeight: '700',
      letterSpacing: 0.3,
    },
    newBadge: {
      backgroundColor: colors.tint,
      paddingHorizontal: 10,
      paddingVertical: 6,
      borderRadius: 16,
      ...Shadows.small,
    },
    newText: {
      color: 'white',
      fontSize: 11,
      fontWeight: '700',
      letterSpacing: 0.3,
    },
  });
}