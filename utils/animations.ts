import { Easing } from 'react-native-reanimated';
import { isReducedMotionPreferred } from './accessibility';

/**
 * Animation utilities for consistent and accessible animations throughout the app
 */

// Animation durations in milliseconds
export const ANIMATION_DURATIONS = {
  fast: 150,
  normal: 300,
  slow: 500,
  extra_slow: 800,
} as const;

// Common easing functions
export const EASING = {
  easeInOut: Easing.inOut(Easing.quad),
  easeOut: Easing.out(Easing.quad),
  easeIn: Easing.in(Easing.quad),
  bounce: Easing.bounce,
  elastic: Easing.elastic(1.5),
  spring: Easing.bezier(0.25, 0.46, 0.45, 0.94),
} as const;

// Animation configuration presets
export const ANIMATION_CONFIGS = {
  // Fade animations
  fadeIn: {
    duration: ANIMATION_DURATIONS.normal,
    easing: EASING.easeOut,
  },
  fadeOut: {
    duration: ANIMATION_DURATIONS.fast,
    easing: EASING.easeIn,
  },
  
  // Scale animations
  scaleIn: {
    duration: ANIMATION_DURATIONS.normal,
    easing: EASING.spring,
  },
  scaleOut: {
    duration: ANIMATION_DURATIONS.fast,
    easing: EASING.easeIn,
  },
  
  // Slide animations
  slideIn: {
    duration: ANIMATION_DURATIONS.normal,
    easing: EASING.easeOut,
  },
  slideOut: {
    duration: ANIMATION_DURATIONS.fast,
    easing: EASING.easeIn,
  },
  
  // Bounce animations
  bounce: {
    duration: ANIMATION_DURATIONS.slow,
    easing: EASING.bounce,
  },
  
  // Success/Error feedback
  success: {
    duration: ANIMATION_DURATIONS.normal,
    easing: EASING.elastic,
  },
  error: {
    duration: ANIMATION_DURATIONS.fast,
    easing: EASING.bounce,
  },
  
  // Screen transitions
  screenTransition: {
    duration: ANIMATION_DURATIONS.normal,
    easing: EASING.easeInOut,
  },
} as const;

/**
 * Get animation duration based on accessibility preferences
 */
export const getAccessibleDuration = async (baseDuration: number): Promise<number> => {
  const reducedMotion = await isReducedMotionPreferred();
  
  if (reducedMotion) {
    // Reduce animation duration for accessibility
    return Math.min(baseDuration * 0.5, 150);
  }
  
  return baseDuration;
};

/**
 * Get animation config with accessibility considerations
 */
export const getAccessibleAnimationConfig = async (configName: keyof typeof ANIMATION_CONFIGS) => {
  const config = ANIMATION_CONFIGS[configName];
  const duration = await getAccessibleDuration(config.duration);
  
  return {
    ...config,
    duration,
  };
};

/**
 * Check if animations should be disabled entirely
 */
export const shouldDisableAnimations = async (): Promise<boolean> => {
  const reducedMotion = await isReducedMotionPreferred();
  return reducedMotion;
};

/**
 * Animation timing functions for different use cases
 */
export const createTimingConfig = (duration: number, easing = EASING.easeInOut) => ({
  duration,
  easing,
});

/**
 * Spring animation configuration
 */
export const createSpringConfig = (damping = 15, stiffness = 150, mass = 1) => ({
  damping,
  stiffness,
  mass,
});

/**
 * Stagger animation delays for multiple elements
 */
export const createStaggerDelay = (index: number, baseDelay = 50): number => {
  return index * baseDelay;
};

/**
 * Animation presets for common UI patterns
 */
export const ANIMATION_PRESETS = {
  // Emoji appearance animation
  emojiAppear: {
    from: { opacity: 0, scale: 0.5 },
    to: { opacity: 1, scale: 1 },
    config: ANIMATION_CONFIGS.scaleIn,
  },
  
  // Card flip animation
  cardFlip: {
    from: { rotateY: '0deg' },
    to: { rotateY: '180deg' },
    config: ANIMATION_CONFIGS.fadeIn,
  },
  
  // Success feedback
  successPulse: {
    from: { scale: 1 },
    to: { scale: 1.2 },
    config: ANIMATION_CONFIGS.success,
  },
  
  // Error shake
  errorShake: {
    from: { translateX: 0 },
    to: { translateX: [-10, 10, -10, 10, 0] },
    config: ANIMATION_CONFIGS.error,
  },
  
  // Screen slide in from right
  slideInRight: {
    from: { translateX: 300, opacity: 0 },
    to: { translateX: 0, opacity: 1 },
    config: ANIMATION_CONFIGS.slideIn,
  },
  
  // Screen slide out to left
  slideOutLeft: {
    from: { translateX: 0, opacity: 1 },
    to: { translateX: -300, opacity: 0 },
    config: ANIMATION_CONFIGS.slideOut,
  },
  
  // Fade in from bottom
  fadeInUp: {
    from: { translateY: 50, opacity: 0 },
    to: { translateY: 0, opacity: 1 },
    config: ANIMATION_CONFIGS.fadeIn,
  },
  
  // Progress bar fill
  progressFill: {
    from: { width: '0%' },
    to: { width: '100%' },
    config: {
      duration: ANIMATION_DURATIONS.slow,
      easing: EASING.easeOut,
    },
  },
} as const;

/**
 * Theme transition animations
 */
export const THEME_TRANSITIONS = {
  colorTransition: {
    duration: ANIMATION_DURATIONS.normal,
    easing: EASING.easeInOut,
  },
  backgroundTransition: {
    duration: ANIMATION_DURATIONS.normal,
    easing: EASING.easeInOut,
  },
} as const;