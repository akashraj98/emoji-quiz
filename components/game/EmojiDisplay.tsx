import { Colors } from '@/constants/theme';
import { useColorScheme } from '@/hooks/use-color-scheme';
import React from 'react';
import { Dimensions, Platform, StyleSheet, Text, View } from 'react-native';

interface EmojiDisplayProps {
  emojis: string[];
  testID?: string;
}

const { width: screenWidth } = Dimensions.get('window');

export function EmojiDisplay({ emojis, testID }: EmojiDisplayProps) {
  const colorScheme = useColorScheme();
  const colors = Colors[colorScheme ?? 'light'];

  // Calculate responsive emoji size based on screen width and number of emojis
  const getEmojiSize = () => {
    const baseSize = 60;
    const maxSize = 80;
    const minSize = 40;
    
    // Adjust size based on number of emojis and screen width
    const availableWidth = screenWidth - 80; // Account for padding
    const emojisPerRow = Math.min(emojis.length, 4);
    const calculatedSize = Math.floor(availableWidth / emojisPerRow) - 20;
    
    return Math.max(minSize, Math.min(maxSize, calculatedSize, baseSize));
  };

  const emojiSize = getEmojiSize();

  // Determine grid layout
  const getGridLayout = () => {
    const emojiCount = emojis.length;
    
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

  const dynamicStyles = StyleSheet.create({
    container: {
      backgroundColor: colors.background,
      borderRadius: 16,
      padding: 20,
      marginVertical: 10,
      // Use boxShadow for web compatibility instead of shadow properties
      ...(Platform.OS === 'web' ? {
        boxShadow: `0 2px 4px ${colors.text}20`,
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
    },
    emojiGrid: {
      flexDirection: 'row',
      flexWrap: 'wrap',
      justifyContent: 'center',
      alignItems: 'center',
      gap: 10,
    },
    emojiContainer: {
      width: emojiSize + 20,
      height: emojiSize + 20,
      justifyContent: 'center',
      alignItems: 'center',
      backgroundColor: colors.background,
      borderRadius: 12,
      borderWidth: 1,
      borderColor: colors.icon + '20',
    },
    emoji: {
      fontSize: emojiSize,
      textAlign: 'center',
    },
  });

  return (
    <View style={[styles.wrapper, dynamicStyles.container]} testID={testID}>
      <View style={dynamicStyles.emojiGrid}>
        {emojis.map((emoji, index) => (
          <View 
            key={`emoji-${index}`} 
            style={dynamicStyles.emojiContainer}
            testID={`emoji-container-${index}`}
          >
            <Text 
              style={dynamicStyles.emoji}
              testID={`emoji-${index}`}
              accessibilityLabel={`Emoji hint ${index + 1}`}
            >
              {emoji}
            </Text>
          </View>
        ))}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  wrapper: {
    alignSelf: 'stretch',
    marginHorizontal: 20,
  },
});