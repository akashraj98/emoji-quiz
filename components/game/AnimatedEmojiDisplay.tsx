import { Colors } from '@/constants/theme';
import { useColorScheme } from '@/hooks/use-color-scheme';
import { getResponsiveSpacing, getPlatformShadow } from '@/utils/accessibility';
import { ANIMATION_PRESETS, createStaggerDelay, getAccessibleAnimationConfig } from '@/utils/animations';
import { getEmojiAccessibilityDescription, getEmojiStyle, getOptimalEmojiSize, processEmojisForDisplay } from '@/utils/emoji';
import React, { useEffect } from 'react';
import { Dimensions, Platform, StyleSheet, Text, View } from 'react-native';
import Animated, { 
  useAnimatedStyle, 
  useSharedValue, 
  withDelay, 
  withTiming,
  runOnJS,
  FadeIn,
  FadeOut,
  SlideInUp,
  BounceIn
} from 'react-native-reanimated';

interface AnimatedEmojiDisplayProps {
  emojis: string[];
  testID?: string;
  accessibilityHint?: string;
  animateOnMount?: boolean;
  staggerDelay?: number;
  onAnimationComplete?: () => void;
}

const { width: screenWidth } = Dimensions.get('window');

export function AnimatedEmojiDisplay({ 
  emojis, 
  testID, 
  accessibilityHint,
  animateOnMount = true,
  staggerDelay = 100,
  onAnimationComplete
}: AnimatedEmojiDisplayProps) {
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

  // Animation values
  const containerOpacity = useSharedValue(animateOnMount ? 0 : 1);
  const containerScale = useSharedValue(animateOnMount ? 0.8 : 1);

  // Individual emoji animation values
  const emojiAnimations = processedEmojis.map(() => ({
    opacity: useSharedValue(animateOnMount ? 0 : 1),
    scale: useSharedValue(animateOnMount ? 0.5 : 1),
    translateY: useSharedValue(animateOnMount ? 20 : 0),
  }));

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

  // Animation effects
  useEffect(() => {
    if (!animateOnMount) return;

    const animateContainer = async () => {
      // Get accessible animation config
      const config = await getAccessibleAnimationConfig('fadeIn');
      
      // Animate container
      containerOpacity.value = withTiming(1, { duration: config.duration });
      containerScale.value = withTiming(1, { 
        duration: config.duration,
        easing: config.easing 
      });

      // Animate emojis with stagger
      emojiAnimations.forEach((animation, index) => {
        const delay = createStaggerDelay(index, staggerDelay);
        
        animation.opacity.value = withDelay(
          delay,
          withTiming(1, { duration: config.duration })
        );
        
        animation.scale.value = withDelay(
          delay,
          withTiming(1, { 
            duration: config.duration,
            easing: config.easing 
          })
        );
        
        animation.translateY.value = withDelay(
          delay,
          withTiming(0, { 
            duration: config.duration,
            easing: config.easing 
          }, (finished) => {
            // Call completion callback on last emoji
            if (finished && index === emojiAnimations.length - 1 && onAnimationComplete) {
              runOnJS(onAnimationComplete)();
            }
          })
        );
      });
    };

    animateContainer();
  }, [animateOnMount, processedEmojis.length]);

  // Animated styles
  const containerAnimatedStyle = useAnimatedStyle(() => ({
    opacity: containerOpacity.value,
    transform: [{ scale: containerScale.value }],
  }));

  const createEmojiAnimatedStyle = (index: number) => 
    useAnimatedStyle(() => ({
      opacity: emojiAnimations[index]?.opacity.value || 1,
      transform: [
        { scale: emojiAnimations[index]?.scale.value || 1 },
        { translateY: emojiAnimations[index]?.translateY.value || 0 },
      ],
    }));

  const dynamicStyles = StyleSheet.create({
    container: {
      backgroundColor: colors.background,
      borderRadius: 16,
      padding: containerPadding,
      marginVertical: getResponsiveSpacing(10),
      ...getPlatformShadow(3, colors.text),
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
      backgroundColor: colors.background,
      borderRadius: 12,
      borderWidth: 1,
      borderColor: colors.icon + '20',
      // Ensure minimum touch target for accessibility
      minWidth: 44,
      minHeight: 44,
    },
    emoji: {
      fontSize: emojiSize,
      textAlign: 'center' as const,
      color: colors.text,
    },
  });

  return (
    <Animated.View 
      style={[styles.wrapper, dynamicStyles.container, containerAnimatedStyle]} 
      testID={testID}
      accessible={true}
      accessibilityRole={'group' as any}
      accessibilityLabel={getAccessibilityDescription()}
      accessibilityHint="These emojis are clues to help you guess the answer"
      entering={animateOnMount ? FadeIn.duration(300) : undefined}
      exiting={FadeOut.duration(200)}
    >
      <View style={dynamicStyles.emojiGrid}>
        {processedEmojis.map((emoji, index) => (
          <Animated.View 
            key={`emoji-${index}`} 
            style={[dynamicStyles.emojiContainer, createEmojiAnimatedStyle(index)]}
            testID={`emoji-container-${index}`}
            accessible={true}
            accessibilityRole={'text' as any}
            entering={animateOnMount ? BounceIn.delay(index * staggerDelay) : undefined}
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
          </Animated.View>
        ))}
      </View>
    </Animated.View>
  );
}

const styles = StyleSheet.create({
  wrapper: {
    alignSelf: 'stretch',
    marginHorizontal: 20,
  },
});