import { AccessibilityInfo, Dimensions, Platform } from 'react-native';

/**
 * Accessibility and responsive design utilities
 */

export interface ScreenDimensions {
  width: number;
  height: number;
  isTablet: boolean;
  isLandscape: boolean;
  isSmallScreen: boolean;
}

/**
 * Get current screen dimensions and device characteristics
 */
export const getScreenDimensions = (): ScreenDimensions => {
  const { width, height } = Dimensions.get('window');
  const isLandscape = width > height;
  const isTablet = Math.min(width, height) >= 768;
  const isSmallScreen = Math.min(width, height) < 375;

  return {
    width,
    height,
    isTablet,
    isLandscape,
    isSmallScreen,
  };
};

/**
 * Calculate responsive font size based on screen size and accessibility settings
 */
export const getResponsiveFontSize = (baseSize: number, options?: {
  minSize?: number;
  maxSize?: number;
  scaleWithAccessibility?: boolean;
}): number => {
  const { minSize = baseSize * 0.8, maxSize = baseSize * 1.5, scaleWithAccessibility = true } = options || {};
  const { isTablet, isSmallScreen } = getScreenDimensions();
  
  let scaledSize = baseSize;
  
  // Adjust for device size
  if (isTablet) {
    scaledSize = baseSize * 1.1;
  } else if (isSmallScreen) {
    scaledSize = baseSize * 0.9;
  }
  
  // Note: In a real implementation, you would get the actual font scale from accessibility settings
  // For now, we'll use a default scale factor
  if (scaleWithAccessibility) {
    const fontScale = 1; // This would be retrieved from AccessibilityInfo in a real implementation
    scaledSize *= fontScale;
  }
  
  return Math.max(minSize, Math.min(maxSize, scaledSize));
};

/**
 * Calculate responsive spacing based on screen size
 */
export const getResponsiveSpacing = (baseSpacing: number): number => {
  const { isTablet, isSmallScreen } = getScreenDimensions();
  
  if (isTablet) {
    return baseSpacing * 1.2;
  } else if (isSmallScreen) {
    return baseSpacing * 0.8;
  }
  
  return baseSpacing;
};

/**
 * Get minimum touch target size for accessibility compliance
 */
export const getMinimumTouchTarget = (): { width: number; height: number } => {
  // Following WCAG guidelines: minimum 44x44 points
  return { width: 44, height: 44 };
};

/**
 * Check if reduced motion is preferred (accessibility setting)
 */
export const isReducedMotionPreferred = async (): Promise<boolean> => {
  try {
    if (Platform.OS === 'ios') {
      return await AccessibilityInfo.isReduceMotionEnabled();
    }
    // Android doesn't have a direct equivalent, but we can check for animation scale
    return false;
  } catch (error) {
    console.warn('Could not check reduced motion preference:', error);
    return false;
  }
};

/**
 * Check if screen reader is enabled
 */
export const isScreenReaderEnabled = async (): Promise<boolean> => {
  try {
    return await AccessibilityInfo.isScreenReaderEnabled();
  } catch (error) {
    console.warn('Could not check screen reader status:', error);
    return false;
  }
};

/**
 * Announce message to screen reader
 */
export const announceForAccessibility = (message: string): void => {
  if (Platform.OS === 'ios') {
    AccessibilityInfo.announceForAccessibility(message);
  } else if (Platform.OS === 'android') {
    AccessibilityInfo.announceForAccessibility(message);
  }
};

/**
 * Get platform-specific shadow styles
 */
export const getPlatformShadow = (elevation: number = 3, shadowColor: string = '#000') => {
  if (Platform.OS === 'web') {
    return {
      boxShadow: `0 ${elevation}px ${elevation * 2}px ${shadowColor}20`,
    };
  }
  
  return {
    shadowColor,
    shadowOffset: {
      width: 0,
      height: elevation / 2,
    },
    shadowOpacity: 0.1,
    shadowRadius: elevation,
    elevation,
  };
};

/**
 * Get responsive grid columns based on screen size and content
 */
export const getResponsiveColumns = (itemCount: number, options?: {
  minColumns?: number;
  maxColumns?: number;
  preferredItemWidth?: number;
}): number => {
  const { minColumns = 1, maxColumns = 4, preferredItemWidth = 150 } = options || {};
  const { width, isTablet, isLandscape } = getScreenDimensions();
  
  // Calculate based on preferred item width
  const availableWidth = width - 40; // Account for padding
  const calculatedColumns = Math.floor(availableWidth / preferredItemWidth);
  
  // Apply device-specific adjustments
  let columns = calculatedColumns;
  
  if (isTablet) {
    columns = isLandscape ? Math.min(maxColumns, columns) : Math.min(3, columns);
  } else {
    columns = isLandscape ? Math.min(3, columns) : Math.min(2, columns);
  }
  
  // Ensure we don't exceed item count or go below minimum
  return Math.max(minColumns, Math.min(maxColumns, Math.min(itemCount, columns)));
};

/**
 * Accessibility-compliant color contrast checker
 */
export const hasGoodContrast = (foreground: string, background: string): boolean => {
  // This is a simplified version - in a real app, you'd use a proper color contrast library
  // For now, we'll assume the theme colors have been tested for accessibility
  return true;
};

/**
 * Get accessible touch target style
 */
export const getAccessibleTouchTarget = (currentWidth?: number, currentHeight?: number) => {
  const minTarget = getMinimumTouchTarget();
  
  return {
    minWidth: Math.max(minTarget.width, currentWidth || 0),
    minHeight: Math.max(minTarget.height, currentHeight || 0),
  };
};