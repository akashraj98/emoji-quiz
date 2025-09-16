import { Colors } from '@/constants/theme';
import { useColorScheme } from '@/hooks/use-color-scheme';
import * as Haptics from 'expo-haptics';
import React, { useEffect } from 'react';
import { StyleSheet, Text, View } from 'react-native';
import Animated, {
    runOnJS,
    useAnimatedStyle,
    useSharedValue,
    withSequence,
    withTiming
} from 'react-native-reanimated';

export interface GameFeedbackProps {
  type: 'success' | 'error' | null;
  message?: string;
  onAnimationComplete?: () => void;
}

export default function GameFeedback({ 
  type, 
  message, 
  onAnimationComplete 
}: GameFeedbackProps) {
  const colorScheme = useColorScheme();
  const colors = Colors[colorScheme ?? 'light'];
  
  // Animation values
  const opacity = useSharedValue(0);
  const scale = useSharedValue(0.8);
  const translateY = useSharedValue(20);

  // Trigger animations when type changes
  useEffect(() => {
    if (type) {
      // Trigger haptic feedback
      if (type === 'success') {
        Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);
      } else if (type === 'error') {
        Haptics.notificationAsync(Haptics.NotificationFeedbackType.Error);
      }

      // Start entrance animation
      opacity.value = withTiming(1, { duration: 200 });
      scale.value = withSequence(
        withTiming(1.1, { duration: 150 }),
        withTiming(1, { duration: 100 })
      );
      translateY.value = withTiming(0, { duration: 200 });

      // Auto-hide after delay
      const hideAnimation = () => {
        opacity.value = withTiming(0, { duration: 200 });
        scale.value = withTiming(0.8, { duration: 200 });
        translateY.value = withTiming(-20, { duration: 200 }, (finished) => {
          if (finished && onAnimationComplete) {
            runOnJS(onAnimationComplete)();
          }
        });
      };

      const timer = setTimeout(hideAnimation, 2000);
      return () => clearTimeout(timer);
    } else {
      // Reset animation values when type is null
      opacity.value = 0;
      scale.value = 0.8;
      translateY.value = 20;
    }
  }, [type, opacity, scale, translateY, onAnimationComplete]);

  const animatedStyle = useAnimatedStyle(() => ({
    opacity: opacity.value,
    transform: [
      { scale: scale.value },
      { translateY: translateY.value }
    ],
  }));

  if (!type) {
    return null;
  }

  const getFeedbackStyles = () => {
    const baseStyle = [styles.feedbackContainer];
    
    if (type === 'success') {
      return [
        ...baseStyle,
        styles.successContainer,
        { backgroundColor: colors.background }
      ];
    } else if (type === 'error') {
      return [
        ...baseStyle,
        styles.errorContainer,
        { backgroundColor: colors.background }
      ];
    }
    
    return baseStyle;
  };

  const getTextStyles = () => {
    const baseStyle = [styles.feedbackText];
    
    if (type === 'success') {
      return [...baseStyle, styles.successText];
    } else if (type === 'error') {
      return [...baseStyle, styles.errorText];
    }
    
    return baseStyle;
  };

  const getDefaultMessage = () => {
    if (type === 'success') {
      return '🎉 Correct!';
    } else if (type === 'error') {
      return '❌ Try again!';
    }
    return '';
  };

  return (
    <View style={styles.container}>
      <Animated.View style={[getFeedbackStyles(), animatedStyle]}>
        <Text style={getTextStyles()}>
          {message || getDefaultMessage()}
        </Text>
      </Animated.View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    position: 'absolute',
    top: '50%',
    left: 0,
    right: 0,
    alignItems: 'center',
    zIndex: 1000,
    pointerEvents: 'none',
  },
  feedbackContainer: {
    paddingHorizontal: 24,
    paddingVertical: 16,
    borderRadius: 12,
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 4,
    },
    shadowOpacity: 0.15,
    shadowRadius: 8,
    elevation: 8,
    borderWidth: 2,
  },
  successContainer: {
    borderColor: '#22c55e',
  },
  errorContainer: {
    borderColor: '#ef4444',
  },
  feedbackText: {
    fontSize: 18,
    fontWeight: '600',
    textAlign: 'center',
  },
  successText: {
    color: '#22c55e',
  },
  errorText: {
    color: '#ef4444',
  },
});