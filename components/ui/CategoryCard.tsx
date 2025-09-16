import React from 'react';
import {
    Dimensions,
    Platform,
    StyleSheet,
    Text,
    TouchableOpacity,
    View
} from 'react-native';
import { Colors } from '../../constants/theme';
import { CATEGORY_EMOJIS, CATEGORY_NAMES } from '../../data/gameData';
import { Category } from '../../data/types';
import { useColorScheme } from '../../hooks/use-color-scheme';
import { useCategoryProgress } from '../../hooks/useProgress';

interface CategoryCardProps {
  category: Category;
  onPress: (category: Category) => void;
  disabled?: boolean;
}

const { width: screenWidth, height: screenHeight } = Dimensions.get('window');

// Responsive card width calculation
const getCardWidth = () => {
  const isTablet = screenWidth >= 768;
  const isLandscape = screenWidth > screenHeight;
  
  if (isTablet) {
    return isLandscape ? (screenWidth - 120) / 4 : (screenWidth - 90) / 3; // 4 or 3 cards per row on tablet
  }
  
  if (isLandscape && screenWidth >= 600) {
    return (screenWidth - 90) / 3; // 3 cards per row on landscape phone
  }
  
  return (screenWidth - 60) / 2; // 2 cards per row on portrait phone
};

const cardWidth = getCardWidth();

export const CategoryCard = React.memo(function CategoryCard({ category, onPress, disabled = false }: CategoryCardProps) {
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

  const styles = createStyles(colors, disabled);

  return (
    <TouchableOpacity
      style={styles.container}
      onPress={handlePress}
      disabled={disabled}
      activeOpacity={0.7}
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
        <Text 
          style={styles.categoryName}
          accessible={false}
          allowFontScaling={true}
          numberOfLines={2}
          adjustsFontSizeToFit={Platform.OS === 'ios'}
        >
          {categoryName}
        </Text>
        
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

function createStyles(colors: typeof Colors.light, disabled: boolean) {
  return StyleSheet.create({
    container: {
      width: cardWidth,
      backgroundColor: colors.background,
      borderRadius: 16,
      padding: 16,
      marginBottom: 16,
      shadowColor: '#000',
      shadowOffset: {
        width: 0,
        height: 2,
      },
      shadowOpacity: 0.1,
      shadowRadius: 4,
      elevation: 3,
      borderWidth: 1,
      borderColor: colors.icon + '20',
      opacity: disabled ? 0.6 : 1,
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
      fontSize: 24,
    },
    categoryName: {
      fontSize: 18,
      fontWeight: '600',
      color: colors.text,
      marginBottom: 16,
      textAlign: 'center',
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
      backgroundColor: '#4CAF50',
      paddingHorizontal: 8,
      paddingVertical: 4,
      borderRadius: 12,
    },
    completedText: {
      color: 'white',
      fontSize: 10,
      fontWeight: '600',
    },
    inProgressBadge: {
      backgroundColor: '#FF9800',
      paddingHorizontal: 8,
      paddingVertical: 4,
      borderRadius: 12,
    },
    inProgressText: {
      color: 'white',
      fontSize: 10,
      fontWeight: '600',
    },
    newBadge: {
      backgroundColor: colors.tint,
      paddingHorizontal: 8,
      paddingVertical: 4,
      borderRadius: 12,
    },
    newText: {
      color: 'white',
      fontSize: 10,
      fontWeight: '600',
    },
  });
}