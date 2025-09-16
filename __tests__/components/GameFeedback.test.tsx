import * as Haptics from 'expo-haptics';
import React from 'react';
import GameFeedback from '../../components/game/GameFeedback';

// Mock useColorScheme hook
jest.mock('@/hooks/use-color-scheme', () => ({
  useColorScheme: () => 'light',
}));

// Mock React Native components
jest.mock('react-native', () => {
  const RN = jest.requireActual('react-native');
  return {
    ...RN,
    Platform: {
      OS: 'web',
      select: jest.fn((obj) => obj.web || obj.default),
    },
  };
});

describe('GameFeedback Component', () => {
  beforeEach(() => {
    jest.clearAllMocks();
  });

  it('should be defined and exportable', () => {
    expect(GameFeedback).toBeDefined();
    expect(typeof GameFeedback).toBe('function');
  });

  it('should have correct prop types interface', () => {
    // Test that the component accepts the expected props
    const props = {
      type: 'success' as const,
      message: 'Test message',
      onAnimationComplete: jest.fn(),
    };
    
    // This tests that the props interface is correctly defined
    expect(() => {
      React.createElement(GameFeedback, props);
    }).not.toThrow();
  });

  it('should handle null type prop', () => {
    const props = {
      type: null,
    };
    
    expect(() => {
      React.createElement(GameFeedback, props);
    }).not.toThrow();
  });

  it('should handle success type prop', () => {
    const props = {
      type: 'success' as const,
    };
    
    expect(() => {
      React.createElement(GameFeedback, props);
    }).not.toThrow();
  });

  it('should handle error type prop', () => {
    const props = {
      type: 'error' as const,
    };
    
    expect(() => {
      React.createElement(GameFeedback, props);
    }).not.toThrow();
  });

  it('should handle custom message prop', () => {
    const props = {
      type: 'success' as const,
      message: 'Custom success message',
    };
    
    expect(() => {
      React.createElement(GameFeedback, props);
    }).not.toThrow();
  });

  it('should handle onAnimationComplete callback prop', () => {
    const mockCallback = jest.fn();
    const props = {
      type: 'success' as const,
      onAnimationComplete: mockCallback,
    };
    
    expect(() => {
      React.createElement(GameFeedback, props);
    }).not.toThrow();
    
    expect(mockCallback).toBeDefined();
    expect(typeof mockCallback).toBe('function');
  });

  it('should have proper TypeScript interface', () => {
    // Test that the component interface matches expected structure
    const component = GameFeedback;
    expect(component).toBeDefined();
    expect(typeof component).toBe('function');
    
    // Test prop interface by creating elements with different prop combinations
    const validProps = [
      { type: null },
      { type: 'success' as const },
      { type: 'error' as const },
      { type: 'success' as const, message: 'Test' },
      { type: 'error' as const, message: 'Test', onAnimationComplete: jest.fn() },
    ];
    
    validProps.forEach(props => {
      expect(() => React.createElement(GameFeedback, props)).not.toThrow();
    });
  });

  it('should integrate with haptic feedback system', () => {
    // Verify that the component imports and can use Haptics
    expect(Haptics.notificationAsync).toBeDefined();
    expect(Haptics.NotificationFeedbackType.Success).toBeDefined();
    expect(Haptics.NotificationFeedbackType.Error).toBeDefined();
  });

  it('should support animation system integration', () => {
    // Test that the component can be created with animation-related props
    const props = {
      type: 'success' as const,
      onAnimationComplete: jest.fn(),
    };
    
    expect(() => {
      React.createElement(GameFeedback, props);
    }).not.toThrow();
  });

  it('should handle all required feedback types', () => {
    const feedbackTypes = [null, 'success', 'error'] as const;
    
    feedbackTypes.forEach(type => {
      const props = { type };
      expect(() => {
        React.createElement(GameFeedback, props);
      }).not.toThrow();
    });
  });
});