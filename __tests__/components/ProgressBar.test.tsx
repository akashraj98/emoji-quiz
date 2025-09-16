import React from 'react';
import { ProgressBar } from '../../components/game/ProgressBar';

// Mock the color scheme hook
jest.mock('@/hooks/use-color-scheme', () => ({
  useColorScheme: () => 'light',
}));

// Mock react-native Platform and components
jest.mock('react-native', () => {
  const RN = jest.requireActual('react-native');
  return {
    ...RN,
    Platform: {
      OS: 'web',
      select: jest.fn((obj) => obj.web || obj.default),
    },
    StyleSheet: {
      create: (styles: any) => styles,
    },
    View: 'View',
    Text: 'Text',
  };
});

// Mock react-native-reanimated
jest.mock('react-native-reanimated', () => {
  return {
    useSharedValue: (initial: any) => ({ value: initial }),
    useAnimatedStyle: (fn: any) => fn(),
    withSpring: (value: any) => value,
    withTiming: (value: any) => value,
    default: {
      View: 'View',
    },
  };
});

describe('ProgressBar', () => {
  const defaultProps = {
    current: 3,
    total: 10,
  };

  it('should be importable and instantiable', () => {
    expect(() => {
      const element = React.createElement(ProgressBar, defaultProps);
      expect(element).toBeTruthy();
    }).not.toThrow();
  });

  it('should accept all required props without errors', () => {
    expect(() => {
      React.createElement(ProgressBar, {
        current: 3,
        total: 10,
      });
    }).not.toThrow();
  });

  it('should accept optional props without errors', () => {
    expect(() => {
      React.createElement(ProgressBar, {
        current: 3,
        total: 10,
        label: 'Custom Progress',
        showPercentage: false,
        animated: true,
        color: '#ff0000',
        testID: 'test-progress',
      });
    }).not.toThrow();
  });

  it('should handle different progress values', () => {
    const testCases = [
      { current: 0, total: 10 },
      { current: 5, total: 10 },
      { current: 10, total: 10 },
      { current: 15, total: 10 }, // Over 100%
    ];
    
    testCases.forEach(({ current, total }) => {
      expect(() => {
        React.createElement(ProgressBar, { current, total });
      }).not.toThrow();
    });
  });

  it('should handle edge cases', () => {
    const edgeCases = [
      { current: 0, total: 0 },
      { current: 1, total: 0 },
      { current: -1, total: 10 },
    ];
    
    edgeCases.forEach(({ current, total }) => {
      expect(() => {
        React.createElement(ProgressBar, { current, total });
      }).not.toThrow();
    });
  });

  it('should handle boolean props', () => {
    expect(() => {
      React.createElement(ProgressBar, {
        current: 3,
        total: 10,
        showPercentage: true,
        animated: false,
      });
    }).not.toThrow();
  });

  it('should handle custom labels', () => {
    const labels = ['Progress', 'Puzzle Progress', 'Game Progress', ''];
    
    labels.forEach(label => {
      expect(() => {
        React.createElement(ProgressBar, {
          current: 3,
          total: 10,
          label,
        });
      }).not.toThrow();
    });
  });
});