import { Colors } from '@/constants/theme';
import { useColorScheme } from '@/hooks/use-color-scheme';
import React, { useEffect } from 'react';
import { Platform, StyleSheet, Text, View } from 'react-native';
import Animated, {
    useAnimatedStyle,
    useSharedValue,
    withSpring,
    withTiming
} from 'react-native-reanimated';

interface ProgressBarProps {
  current: number;
  total: number;
  label?: string;
  showPercentage?: boolean;
  animated?: boolean;
  color?: string;
  testID?: string;
}

export function ProgressBar({ 
  current, 
  total, 
  label = 'Progress',
  showPercentage = true,
  animated = true,
  color,
  testID 
}: ProgressBarProps) {
  const colorScheme = useColorScheme();
  const colors = Colors[colorScheme ?? 'light'];
  
  // Animation values
  const progressWidth = useSharedValue(0);
  const progressOpacity = useSharedValue(0);

  // Calculate progress percentage
  const percentage = total > 0 ? Math.min((current / total) * 100, 100) : 0;
  const progressDecimal = percentage / 100;

  // Update animation when progress changes
  useEffect(() => {
    if (animated) {
      progressWidth.value = withSpring(progressDecimal, {
        damping: 15,
        stiffness: 150,
      });
      progressOpacity.value = withTiming(1, { duration: 300 });
    } else {
      progressWidth.value = progressDecimal;
      progressOpacity.value = 1;
    }
  }, [progressDecimal, animated, progressWidth, progressOpacity]);

  const progressBarColor = color || colors.tint;

  const dynamicStyles = StyleSheet.create({
    container: {
      backgroundColor: colors.background,
      borderRadius: 12,
      padding: 16,
      marginHorizontal: 20,
      marginVertical: 8,
      // Use boxShadow for web compatibility
      ...(Platform.OS === 'web' ? {
        boxShadow: `0 2px 8px ${colors.text}15`,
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
      borderWidth: 1,
      borderColor: colors.icon + '20',
    },
    labelText: {
      color: colors.text,
    },
    progressText: {
      color: colors.text,
    },
    percentageText: {
      color: colors.tint,
    },
    progressTrack: {
      backgroundColor: colors.icon + '20',
    },
  });

  const animatedProgressStyle = useAnimatedStyle(() => ({
    width: `${progressWidth.value * 100}%`,
    opacity: progressOpacity.value,
  }));

  const getProgressColor = (): string => {
    if (percentage >= 100) return '#22c55e'; // Green for complete
    if (percentage >= 75) return '#3b82f6'; // Blue for good progress
    if (percentage >= 50) return '#f59e0b'; // Orange for moderate progress
    if (percentage >= 25) return '#eab308'; // Yellow for some progress
    return '#6b7280'; // Gray for minimal progress
  };

  const finalProgressColor = color || getProgressColor();

  return (
    <View style={[dynamicStyles.container]} testID={testID}>
      <View style={styles.header}>
        <Text style={[styles.label, dynamicStyles.labelText]}>{label}</Text>
        <View style={styles.progressInfo}>
          <Text 
            style={[styles.progressText, dynamicStyles.progressText]}
            testID="progress-text"
          >
            {current} / {total}
          </Text>
          {showPercentage && (
            <Text 
              style={[styles.percentage, dynamicStyles.percentageText]}
              testID="progress-percentage"
            >
              {Math.round(percentage)}%
            </Text>
          )}
        </View>
      </View>
      
      <View style={[styles.progressTrack, dynamicStyles.progressTrack]}>
        <Animated.View 
          style={[
            styles.progressFill,
            { backgroundColor: finalProgressColor },
            animatedProgressStyle
          ]}
          testID="progress-fill"
        />
      </View>
      
      {/* Progress indicators */}
      <View style={styles.indicators}>
        {Array.from({ length: Math.min(total, 10) }, (_, index) => {
          const isCompleted = index < current;
          const isCurrent = index === current;
          
          return (
            <View
              key={index}
              style={[
                styles.indicator,
                isCompleted && { backgroundColor: finalProgressColor },
                isCurrent && { 
                  backgroundColor: finalProgressColor + '60',
                  borderColor: finalProgressColor,
                  borderWidth: 2,
                },
                !isCompleted && !isCurrent && { backgroundColor: colors.icon + '30' }
              ]}
              testID={`progress-indicator-${index}`}
            />
          );
        })}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 12,
  },
  label: {
    fontSize: 16,
    fontWeight: '600',
  },
  progressInfo: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  progressText: {
    fontSize: 14,
    fontWeight: '500',
  },
  percentage: {
    fontSize: 14,
    fontWeight: 'bold',
  },
  progressTrack: {
    height: 8,
    borderRadius: 4,
    overflow: 'hidden',
    marginBottom: 12,
  },
  progressFill: {
    height: '100%',
    borderRadius: 4,
  },
  indicators: {
    flexDirection: 'row',
    justifyContent: 'center',
    gap: 6,
  },
  indicator: {
    width: 8,
    height: 8,
    borderRadius: 4,
  },
});