import { Colors } from '@/constants/theme';
import { useColorScheme } from '@/hooks/use-color-scheme';
import { getAccessibleAnimationConfig, THEME_TRANSITIONS } from '@/utils/animations';
import React, { useEffect } from 'react';
import { StyleSheet, ViewStyle } from 'react-native';
import Animated, {
  useAnimatedStyle,
  useSharedValue,
  withTiming,
  FadeIn,
  FadeOut,
  SlideInRight,
  SlideOutLeft,
  Layout,
} from 'react-native-reanimated';

export type TransitionType = 'fade' | 'slide' | 'scale' | 'none';

interface AnimatedScreenTransitionProps {
  children: React.ReactNode;
  transitionType?: TransitionType;
  duration?: number;
  style?: ViewStyle;
  testID?: string;
  onTransitionComplete?: () => void;
}

export function AnimatedScreenTransition({
  children,
  transitionType = 'fade',
  duration = 300,
  style,
  testID,
  onTransitionComplete
}: AnimatedScreenTransitionProps) {
  const colorScheme = useColorScheme();
  const colors = Colors[colorScheme ?? 'light'];

  // Animation values
  const opacity = useSharedValue(0);
  const translateX = useSharedValue(300);
  const scale = useSharedValue(0.9);

  // Theme transition values for smooth color changes
  const backgroundColorProgress = useSharedValue(0);

  useEffect(() => {
    const animateIn = async () => {
      const config = await getAccessibleAnimationConfig('screenTransition');
      const animDuration = duration || config.duration;

      if (transitionType === 'fade') {
        opacity.value = withTiming(1, { duration: animDuration }, (finished) => {
          if (finished && onTransitionComplete) {
            onTransitionComplete();
          }
        });
      } else if (transitionType === 'slide') {
        opacity.value = withTiming(1, { duration: animDuration });
        translateX.value = withTiming(0, { duration: animDuration }, (finished) => {
          if (finished && onTransitionComplete) {
            onTransitionComplete();
          }
        });
      } else if (transitionType === 'scale') {
        opacity.value = withTiming(1, { duration: animDuration });
        scale.value = withTiming(1, { duration: animDuration }, (finished) => {
          if (finished && onTransitionComplete) {
            onTransitionComplete();
          }
        });
      }

      // Animate theme transition
      backgroundColorProgress.value = withTiming(1, { 
        duration: THEME_TRANSITIONS.backgroundTransition.duration 
      });
    };

    animateIn();
  }, [transitionType, duration]);

  // Animated styles
  const animatedStyle = useAnimatedStyle(() => {
    const baseStyle: any = {
      flex: 1,
    };

    if (transitionType === 'fade') {
      baseStyle.opacity = opacity.value;
    } else if (transitionType === 'slide') {
      baseStyle.opacity = opacity.value;
      baseStyle.transform = [{ translateX: translateX.value }];
    } else if (transitionType === 'scale') {
      baseStyle.opacity = opacity.value;
      baseStyle.transform = [{ scale: scale.value }];
    }

    return baseStyle;
  });

  // Theme-aware animated style
  const themeAnimatedStyle = useAnimatedStyle(() => ({
    backgroundColor: colors.background,
  }));

  const getEnteringAnimation = () => {
    switch (transitionType) {
      case 'slide':
        return SlideInRight.duration(duration);
      case 'fade':
        return FadeIn.duration(duration);
      case 'scale':
        return FadeIn.duration(duration).withInitialValues({ transform: [{ scale: 0.9 }] });
      default:
        return undefined;
    }
  };

  const getExitingAnimation = () => {
    switch (transitionType) {
      case 'slide':
        return SlideOutLeft.duration(duration * 0.7);
      case 'fade':
        return FadeOut.duration(duration * 0.7);
      case 'scale':
        return FadeOut.duration(duration * 0.7);
      default:
        return undefined;
    }
  };

  if (transitionType === 'none') {
    return (
      <Animated.View 
        style={[styles.container, themeAnimatedStyle, style]}
        testID={testID}
        layout={Layout.springify()}
      >
        {children}
      </Animated.View>
    );
  }

  return (
    <Animated.View
      style={[styles.container, themeAnimatedStyle, animatedStyle, style]}
      testID={testID}
      entering={getEnteringAnimation()}
      exiting={getExitingAnimation()}
      layout={Layout.springify()}
    >
      {children}
    </Animated.View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
});