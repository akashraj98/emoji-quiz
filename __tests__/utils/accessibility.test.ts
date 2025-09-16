import { Dimensions } from 'react-native';
import {
  getAccessibleTouchTarget,
  getMinimumTouchTarget,
  getPlatformShadow,
  getResponsiveColumns,
  getResponsiveFontSize,
  getResponsiveSpacing,
  getScreenDimensions,
  hasGoodContrast,
} from '../../utils/accessibility';

// Mock Dimensions
jest.mock('react-native', () => ({
  Dimensions: {
    get: jest.fn(),
  },
  Platform: {
    OS: 'ios',
  },
  AccessibilityInfo: {
    isReduceMotionEnabled: jest.fn(),
    isScreenReaderEnabled: jest.fn(),
    announceForAccessibility: jest.fn(),
  },
}));

const mockDimensions = Dimensions.get as jest.MockedFunction<typeof Dimensions.get>;

describe('Accessibility Utils', () => {
  beforeEach(() => {
    jest.clearAllMocks();
  });

  describe('getScreenDimensions', () => {
    it('should identify tablet correctly', () => {
      mockDimensions.mockReturnValue({ width: 1024, height: 768, scale: 2, fontScale: 1 });
      
      const dimensions = getScreenDimensions();
      
      expect(dimensions.isTablet).toBe(true);
      expect(dimensions.isLandscape).toBe(true);
      expect(dimensions.isSmallScreen).toBe(false);
    });

    it('should identify small screen correctly', () => {
      mockDimensions.mockReturnValue({ width: 320, height: 568, scale: 2, fontScale: 1 });
      
      const dimensions = getScreenDimensions();
      
      expect(dimensions.isTablet).toBe(false);
      expect(dimensions.isLandscape).toBe(false);
      expect(dimensions.isSmallScreen).toBe(true);
    });

    it('should identify landscape orientation correctly', () => {
      mockDimensions.mockReturnValue({ width: 667, height: 375, scale: 2, fontScale: 1 });
      
      const dimensions = getScreenDimensions();
      
      expect(dimensions.isLandscape).toBe(true);
      expect(dimensions.isTablet).toBe(false);
    });
  });

  describe('getResponsiveFontSize', () => {
    it('should scale font size for tablet', () => {
      mockDimensions.mockReturnValue({ width: 1024, height: 768, scale: 2, fontScale: 1 });
      
      const fontSize = getResponsiveFontSize(16);
      
      expect(fontSize).toBeGreaterThan(16);
    });

    it('should scale font size for small screen', () => {
      mockDimensions.mockReturnValue({ width: 320, height: 568, scale: 2, fontScale: 1 });
      
      const fontSize = getResponsiveFontSize(16);
      
      expect(fontSize).toBeLessThan(16);
    });

    it('should respect min and max size limits', () => {
      mockDimensions.mockReturnValue({ width: 1024, height: 768, scale: 2, fontScale: 1 });
      
      const fontSize = getResponsiveFontSize(16, { minSize: 14, maxSize: 18 });
      
      expect(fontSize).toBeGreaterThanOrEqual(14);
      expect(fontSize).toBeLessThanOrEqual(18);
    });
  });

  describe('getResponsiveSpacing', () => {
    it('should increase spacing for tablet', () => {
      mockDimensions.mockReturnValue({ width: 1024, height: 768, scale: 2, fontScale: 1 });
      
      const spacing = getResponsiveSpacing(16);
      
      expect(spacing).toBeGreaterThan(16);
    });

    it('should decrease spacing for small screen', () => {
      mockDimensions.mockReturnValue({ width: 320, height: 568, scale: 2, fontScale: 1 });
      
      const spacing = getResponsiveSpacing(16);
      
      expect(spacing).toBeLessThan(16);
    });
  });

  describe('getMinimumTouchTarget', () => {
    it('should return WCAG compliant touch target size', () => {
      const target = getMinimumTouchTarget();
      
      expect(target.width).toBe(44);
      expect(target.height).toBe(44);
    });
  });

  describe('getPlatformShadow', () => {
    it('should return shadow styles for non-web platforms', () => {
      const shadow = getPlatformShadow(3, '#000');
      
      expect(shadow).toHaveProperty('shadowColor');
      expect(shadow).toHaveProperty('shadowOffset');
      expect(shadow).toHaveProperty('shadowOpacity');
      expect(shadow).toHaveProperty('shadowRadius');
      expect(shadow).toHaveProperty('elevation');
    });
  });

  describe('getResponsiveColumns', () => {
    it('should calculate appropriate columns for tablet landscape', () => {
      mockDimensions.mockReturnValue({ width: 1024, height: 768, scale: 2, fontScale: 1 });
      
      const columns = getResponsiveColumns(10);
      
      expect(columns).toBeGreaterThan(2);
      expect(columns).toBeLessThanOrEqual(4);
    });

    it('should limit columns for phone portrait', () => {
      mockDimensions.mockReturnValue({ width: 375, height: 667, scale: 2, fontScale: 1 });
      
      const columns = getResponsiveColumns(10);
      
      expect(columns).toBeLessThanOrEqual(2);
    });

    it('should not exceed item count', () => {
      mockDimensions.mockReturnValue({ width: 1024, height: 768, scale: 2, fontScale: 1 });
      
      const columns = getResponsiveColumns(2);
      
      expect(columns).toBeLessThanOrEqual(2);
    });
  });

  describe('getAccessibleTouchTarget', () => {
    it('should ensure minimum touch target size', () => {
      const target = getAccessibleTouchTarget(30, 30);
      
      expect(target.minWidth).toBe(44);
      expect(target.minHeight).toBe(44);
    });

    it('should preserve larger dimensions', () => {
      const target = getAccessibleTouchTarget(60, 50);
      
      expect(target.minWidth).toBe(60);
      expect(target.minHeight).toBe(50);
    });
  });

  describe('hasGoodContrast', () => {
    it('should return true for accessibility compliance', () => {
      const result = hasGoodContrast('#000000', '#ffffff');
      
      expect(result).toBe(true);
    });
  });
});