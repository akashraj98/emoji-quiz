import { Colors } from '@/constants/theme';
import { useColorScheme } from '@/hooks/use-color-scheme';
import { announceForAccessibility } from '@/utils/accessibility';
import { ANIMATION_CONFIGS, getAccessibleAnimationConfig } from '@/utils/animations';
import * as Haptics from 'expo-haptics';
import React, { useEffect } from 'react';
import { Platform, StyleSheet, Text, View } from 'react-native';
import Animated, {
  Easing,
  runOnJS,
  useAnimatedStyle,
  useSharedValue,
  withSequence,
  withTiming,
  withSpring,
  FadeIn,
  FadeOut,
  SlideInUp,
  SlideOutDown,
  BounceIn,
  ZoomIn,
} from 'react-native-reanimated';

export type FeedbackType = 'success' | 'error' | 'hint' | 'info';

interface AnimatedGameFeedbackProps {
  type: FeedbackType;
  message: string;
  visible: boolean;
  onHide?: () => void;
  autoHide?: boolean;
  autoHideDelay?: number;
  testID?: string;
}

export function AnimatedGameFeedback({
  type,
  message,
  visible,
  onHide,
  autoHide = true,
  autoHideDelay = 2000,
  testID
}: AnimatedGameFeedbackProps) {
  const colorScheme = useColorScheme();
  const colors = Colors[colorScheme ?? 'light'];

  // Animation values
  const opacity = useSharedValue(0);
  const scale = useSharedValue(0.8);
  const translateY = useSharedValue(20);
  const shakeX = useSharedValue(0);

  // Get feedback configuration
  const getFeedbackConfig = () => {
    switch (type) {
      case 'success':
        return {
          backgroundColor: '#4CAF50',
          textColor: '#FFFFFF',
          icon: '✓',
          haptic: Haptics.ImpactFeedbackStyle.Light,
          announcement: `Success: ${message}`,
        };
      case 'error':
        return {
          backgroundColor: '#F44336',
          textColor: '#FFFFFF',
          icon: '✗',
          haptic: Haptics.ImpactFeedbackStyle.Medium,
          announcement: `Error: ${message}`,
        };
      case 'hint':
        return {
          backgroundColor: '#FF9800',
          textColor: '#FFFFFF',
          icon: '💡',
          haptic: Haptics.ImpactFeedbackStyle.Light,
          announcement: `Hint: ${message}`,
        };
      case 'info':
        return {
          backgroundColor: colors.tint,
          textColor: '#FFFFFF',
          icon: 'ℹ',
          haptic: Haptics.ImpactFeedbackStyle.Light,
          announcement: `Info: ${message}`,
        };
      default:
        return {
          backgroundColor: colors.background,
          textColor: colors.text,
          icon: '',
          haptic: Haptics.ImpactFeedbackStyle.Light,
          announcement: message,
        };
    }
  };

  const config = getFeedbackConfig();

  // Animation effects
  useEffect(() => {
    if (visible) {
      showFeedback();
    } else {
      hideFeedback();
    }
  }, [visible]);

  const showFeedback = async () => {
    // Provide haptic feedback
    if (Platform.OS !== 'web') {
      try {
        await Haptics.impactAsync(config.haptic);
      } catch (error) {
        console.warn('Haptic feedback not available:', error);
      }
    }

    // Announce for accessibility
    announceForAccessibility(config.announcement);

    // Get accessible animation config
    const animConfig = await getAccessibleAnimationConfig('fadeIn');

    // Show animation based on feedback type
    if (type === 'success') {
      // Success: bounce in with scale
      opacity.value = withTiming(1, { duration: animConfig.duration });
      scale.value = withSequence(
        withTiming(1.2, { duration: animConfig.duration / 2 }),
        withSpring(1, { damping: 8, stiffness: 100 })
      );
      translateY.value = withTiming(0, { duration: animConfig.duration });
    } else if (type === 'error') {
      // Error: shake animation
      opacity.value = withTiming(1, { duration: animConfig.duration });
      scale.value = withTiming(1, { duration: animConfig.duration });
      translateY.value = withTiming(0, { duration: animConfig.duration });
      
      // Shake effect
      shakeX.value = withSequence(
        withTiming(-10, { duration: 50 }),
        withTiming(10, { duration: 50 }),
        withTiming(-10, { duration: 50 }),
        withTiming(10, { duration: 50 }),
        withTiming(0, { duration: 50 })
      );
    } else {
      // Default: fade in with slide up
      opacity.value = withTiming(1, { duration: animConfig.duration });
      scale.value = withTiming(1, { duration: animConfig.duration });
      translateY.value = withTiming(0, { duration: animConfig.duration });
    }

    // Auto hide
    if (autoHide && onHide) {
      setTimeout(() => {
        onHide();
      }, autoHideDelay);
    }
  };

  const hideFeedback = async () => {
    const animConfig = await getAccessibleAnimationConfig('fadeOut');
    
    opacity.value = withTiming(0, { duration: animConfig.duration });
    scale.value = withTiming(0.8, { duration: animConfig.duration });
    translateY.value = withTiming(20, { 
      duration: animConfig.duration,
      easing: Easing.in(Easing.quad)
    });
  };

  // Animated styles
  const animatedStyle = useAnimatedStyle(() => ({
    opacity: opacity.value,
    transform: [
      { scale: scale.value },
      { translateY: translateY.value },
      { translateX: shakeX.value },
    ],
  }));

  const dynamicStyles = StyleSheet.create({
    container: {
      backgroundColor: config.backgroundColor,
      borderRadius: 12,
      paddingHorizontal: 20,
      paddingVertical: 12,
      marginHorizontal: 20,
      marginVertical: 10,
      flexDirection: 'row',
      alignItems: 'center',
      justifyContent: 'center',
      shadowColor: '#000',
      shadowOffset: {
        width: 0,
        height: 2,
      },
      shadowOpacity: 0.25,
      shadowRadius: 4,
      elevation: 5,
      minHeight: 44, // Accessibility minimum touch target
    },
    icon: {
      fontSize: 18,
      marginRight: 8,
      color: config.textColor,
    },
    message: {
      fontSize: 16,
      fontWeight: '600',
      color: config.textColor,
      textAlign: 'center',
      flex: 1,
    },
  });

  if (!visible) {
    return null;
  }

  return (
    <Animated.View
      style={[dynamicStyles.container, animatedStyle]}
      testID={testID}
      accessible={true}
      accessibilityRole="alert"
      accessibilityLabel={config.announcement}
      accessibilityLiveRegion="polite"
      entering={type === 'success' ? BounceIn.duration(400) : 
               type === 'error' ? ZoomIn.duration(300) : 
               SlideInUp.duration(300)}
      exiting={SlideOutDown.duration(200)}
    >
      {config.icon && (
        <Text 
          style={dynamicStyles.icon}
          accessible={false}
        >
          {config.icon}
        </Text>
      )}
      <Text 
        style={dynamicStyles.message}
        accessible={false}
        allowFontScaling={true}
        numberOfLines={2}
      >
        {message}
      </Text>
    </Animated.View>
  );
}