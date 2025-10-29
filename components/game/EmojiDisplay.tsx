import { Colors, Shadows } from '@/constants/theme';
import { useColorScheme } from '@/hooks/use-color-scheme';
import { getResponsiveSpacing } from '@/utils/accessibility';
import { getEmojiAccessibilityDescription, getEmojiStyle, getOptimalEmojiSize, processEmojisForDisplay } from '@/utils/emoji';
import React from 'react';
import { Dimensions, Platform, StyleSheet, Text, View } from 'react-native';

interface EmojiDisplayProps {
  emojis: string[];
  testID?: string;
  accessibilityHint?: string;
}

const { width: screenWidth } = Dimensions.get('window');

export const EmojiDisplay = React.memo(function EmojiDisplay({ emojis, testID, accessibilityHint }: EmojiDisplayProps) {
  const colorScheme = useColorScheme();
  const colors = Colors[colorScheme ?? 'light'];

  // Process emojis for consistent cross-platform display
  const processedEmojis = processEmojisForDisplay(emojis);

  // Calculate responsive emoji size using utility
  const baseSize = 60;
  const emojiSize = getOptimalEmojiSize(baseSize, screenWidth);
  
  // Get responsive spacing
  const containerPadding = getResponsiveSpacing(20);
  const emojiGap = getResponsiveSpacing(10);

  // Determine grid layout
  const getGridLayout = () => {
    const emojiCount = processedEmojis.length;
    
    if (emojiCount <= 2) {
      return { columns: emojiCount, rows: 1 };
    } else if (emojiCount <= 4) {
      return { columns: 2, rows: Math.ceil(emojiCount / 2) };
    } else if (emojiCount <= 6) {
      return { columns: 3, rows: Math.ceil(emojiCount / 3) };
    } else {
      return { columns: 4, rows: Math.ceil(emojiCount / 4) };
    }
  };

  const { columns } = getGridLayout();

  // Create accessibility description for screen readers
  const getAccessibilityDescription = () => {
    const emojiCount = processedEmojis.length;
    const emojiDescriptions = processedEmojis.map(emoji => getEmojiAccessibilityDescription(emoji)).join(', ');
    const baseDescription = `Puzzle with ${emojiCount} emoji clue${emojiCount > 1 ? 's' : ''}: ${emojiDescriptions}`;
    return accessibilityHint ? `${baseDescription}. ${accessibilityHint}` : baseDescription;
  };

  const dynamicStyles = StyleSheet.create({
    container: {
      backgroundColor: colors.backgroundSecondary || colors.background,
      borderRadius: 24,
      padding: containerPadding,
      marginVertical: getResponsiveSpacing(10),
      ...Shadows.large,
      borderWidth: 1,
      borderColor: colors.border,
    },
    emojiGrid: {
      flexDirection: 'row',
      flexWrap: 'wrap',
      justifyContent: 'center',
      alignItems: 'center',
      gap: emojiGap,
    },
    emojiContainer: {
      width: emojiSize + getResponsiveSpacing(20),
      height: emojiSize + getResponsiveSpacing(20),
      justifyContent: 'center',
      alignItems: 'center',
      backgroundColor: colors.surface || colors.background,
      borderRadius: 16,
      borderWidth: 2,
      borderColor: colors.tint + '20',
      // Ensure minimum touch target for accessibility
      minWidth: 44,
      minHeight: 44,
      ...Shadows.small,
    },
    emoji: {
      ...getEmojiStyle(emojiSize),
      color: colors.text,
      textShadowColor: colors.tint + '30',
      textShadowOffset: { width: 0, height: 1 },
      textShadowRadius: 2,
    },
  });

  return (
    <View 
      style={[styles.wrapper, dynamicStyles.container]} 
      testID={testID}
      accessible={true}
      accessibilityRole="none"
      accessibilityLabel={getAccessibilityDescription()}
      accessibilityHint="These emojis are clues to help you guess the answer"
    >
      <View style={dynamicStyles.emojiGrid}>
        {processedEmojis.map((emoji, index) => (
          <View 
            key={`emoji-${index}`} 
            style={dynamicStyles.emojiContainer}
            testID={`emoji-container-${index}`}
            accessible={true}
            accessibilityRole="none"
          >
            <Text 
              style={dynamicStyles.emoji}
              testID={`emoji-${index}`}
              accessibilityLabel={`Emoji clue ${index + 1}: ${getEmojiAccessibilityDescription(emoji)}`}
              accessibilityHint={`Part ${index + 1} of ${processedEmojis.length} emoji clues`}
              allowFontScaling={true}
              adjustsFontSizeToFit={Platform.OS === 'ios'}
              minimumFontScale={0.8}
            >
              {emoji}
            </Text>
          </View>
        ))}
      </View>
    </View>
  );
});

const styles = StyleSheet.create({
  wrapper: {
    alignSelf: 'stretch',
    marginHorizontal: 20,
  },
});