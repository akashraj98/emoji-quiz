import { Colors } from '@/constants/theme';
import { useColorScheme } from '@/hooks/use-color-scheme';
import { getAccessibleAnimationConfig } from '@/utils/animations';
import React, { useEffect } from 'react';
import { StyleSheet, Text, View, ViewStyle } from 'react-native';
import Animated, {
  useAnimatedStyle,
  useSharedValue,
  withTiming,
  interpolateColor,
  Easing,
} from 'react-native-reanimated';

interface AnimatedProgressBarProps {
  progress: number; // 0 to 100
  height?: number;
  showPercentage?: boolean;
  animated?: boolean;
  color?: string;
  backgroundColor?: string;
  borderRadius?: number;
  style?: ViewStyle;
  testID?: string;
  accessibilityLabel?: string;
}

export function AnimatedProgressBar({
  progress,
  height = 8,
  showPercentage = false,
  animated = true,
  color,
  backgroundColor,
  borderRadius = 4,
  style,
  testID,
  accessibilityLabel
}: AnimatedProgressBarProps) {
  const colorScheme = useColorScheme();
  const colors = Colors[colorScheme ?? 'light'];

  // Animation values
  const progressValue = useSharedValue(0);
  const colorProgress = useSharedValue(0);

  // Default colors
  const defaultColor = color || colors.tint;
  const defaultBackgroundColor = backgroundColor || colors.icon + '30';

  useEffect(() => {
    const animateProgress = async () => {
      if (!animated) {
        progressValue.value = progress;
        colorProgress.value = progress / 100;
        return;
      }

      const config = await getAccessibleAnimationConfig('fadeIn');
      
      progressValue.value = withTiming(progress, {
        duration: config.duration * 2, // Slower for progress animation
        easing: Easing.out(Easing.quad),
      });

      colorProgress.value = withTiming(progress / 100, {
        duration: config.duration * 2,
        easing: Easing.out(Easing.quad),
      });
    };

    animateProgress();
  }, [progress, animated]);

  // Animated styles
  const progressBarStyle = useAnimatedStyle(() => {
    const width = `${Math.max(0, Math.min(100, progressValue.value))}%`;
    
    // Color interpolation for different progress levels
    const interpolatedColor = interpolateColor(
      colorProgress.value,
      [0, 0.5, 1],
      ['#FF6B6B', '#FFD93D', '#6BCF7F'] // Red -> Yellow -> Green
    );

    return {
      width,
      backgroundColor: color || interpolatedColor,
    };
  });

  const containerStyle = useAnimatedStyle(() => ({
    backgroundColor: defaultBackgroundColor,
  }));

  const dynamicStyles = StyleSheet.create({
    container: {
      height,
      borderRadius,
      overflow: 'hidden',
      justifyContent: 'center',
    },
    progressBar: {
      height: '100%',
      borderRadius,
    },
    percentageContainer: {
      flexDirection: 'row',
      justifyContent: 'space-between',
      alignItems: 'center',
      marginTop: 4,
    },
    percentageText: {
      fontSize: 12,
      fontWeight: '500',
      color: colors.text,
    },
  });

  const clampedProgress = Math.max(0, Math.min(100, progress));
  const accessibilityValue = accessibilityLabel || `Progress: ${Math.round(clampedProgress)}%`;

  return (
    <View style={[style]} testID={testID}>
      <Animated.View
        style={[dynamicStyles.container, containerStyle]}
        accessible={true}
        accessibilityRole="progressbar"
        accessibilityLabel={accessibilityValue}
        accessibilityValue={{ min: 0, max: 100, now: clampedProgress }}
      >
        <Animated.View
          style={[dynamicStyles.progressBar, progressBarStyle]}
          testID={testID ? `${testID}-fill` : undefined}
        />
      </Animated.View>
      
      {showPercentage && (
        <View style={dynamicStyles.percentageContainer}>
          <Text 
            style={dynamicStyles.percentageText}
            accessible={false}
            allowFontScaling={true}
          >
            {Math.round(clampedProgress)}%
          </Text>
        </View>
      )}
    </View>
  );
}