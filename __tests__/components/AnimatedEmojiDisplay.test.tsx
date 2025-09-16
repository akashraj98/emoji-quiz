import { render, screen } from '@testing-library/react-native';
import React from 'react';
import { AnimatedEmojiDisplay } from '../../components/game/AnimatedEmojiDisplay';

// Mock the color scheme hook
jest.mock('@/hooks/use-color-scheme', () => ({
  useColorScheme: () => 'light',
}));

// Mock utility functions
jest.mock('@/utils/accessibility', () => ({
  getResponsiveSpacing: (value: number) => value,
  getPlatformShadow: () => ({ elevation: 3 }),
}));

jest.mock('@/utils/emoji', () => ({
  processEmojisForDisplay: (emojis: string[]) => emojis,
  getOptimalEmojiSize: () => 60,
  getEmojiStyle: (size: number) => ({ fontSize: size, textAlign: 'center' }),
  getEmojiAccessibilityDescription: (emoji: string) => `description for ${emoji}`,
}));

jest.mock('@/utils/animations', () => ({
  createStaggerDelay: (index: number, delay: number) => index * delay,
  getAccessibleAnimationConfig: jest.fn().mockResolvedValue({
    duration: 300,
    easing: { __brand: 'Easing' },
  }),
}));

// Mock react-native-reanimated
jest.mock('react-native-reanimated', () => {
  const React = require('react');
  
  return {
    useSharedValue: (initial: any) => ({ value: initial }),
    useAnimatedStyle: (fn: () => any) => fn(),
    withTiming: (value: any, config?: any, callback?: any) => {
      if (callback) callback(true);
      return value;
    },
    withDelay: (delay: number, animation: any) => animation,
    runOnJS: (fn: any) => fn,
    FadeIn: { duration: (d: number) => ({ duration: d }) },
    FadeOut: { duration: (d: number) => ({ duration: d }) },
    BounceIn: { delay: (d: number) => ({ delay: d }) },
    default: {
      View: (props: any) => React.createElement('div', props, props.children),
    },
  };
});

describe('AnimatedEmojiDisplay', () => {
  const mockEmojis = ['🎬', '🎵', '💭'];

  it('renders emojis correctly', () => {
    render(<AnimatedEmojiDisplay emojis={mockEmojis} testID="animated-emoji-display" />);
    
    // Check if all emojis are rendered
    mockEmojis.forEach((emoji, index) => {
      expect(screen.getByTestId(`emoji-${index}`)).toBeTruthy();
      expect(screen.getByText(emoji)).toBeTruthy();
    });
  });

  it('applies correct accessibility properties', () => {
    render(<AnimatedEmojiDisplay emojis={mockEmojis} testID="animated-emoji-display" />);
    
    const container = screen.getByTestId('animated-emoji-display');
    expect(container.props.accessible).toBe(true);
    expect(container.props.accessibilityRole).toBe('group');
    expect(container.props.accessibilityLabel).toContain('Puzzle with 3 emoji clues');
  });

  it('includes custom accessibility hint when provided', () => {
    const customHint = 'These emojis represent a movie title';
    render(
      <AnimatedEmojiDisplay 
        emojis={mockEmojis} 
        testID="animated-emoji-display" 
        accessibilityHint={customHint}
      />
    );
    
    const container = screen.getByTestId('animated-emoji-display');
    expect(container.props.accessibilityLabel).toContain(customHint);
  });

  it('handles animation props correctly', () => {
    const onComplete = jest.fn();
    render(
      <AnimatedEmojiDisplay 
        emojis={mockEmojis} 
        testID="animated-emoji-display"
        animateOnMount={true}
        staggerDelay={150}
        onAnimationComplete={onComplete}
      />
    );
    
    expect(screen.getByTestId('animated-emoji-display')).toBeTruthy();
  });

  it('handles empty emoji array', () => {
    render(<AnimatedEmojiDisplay emojis={[]} testID="animated-emoji-display" />);
    
    expect(screen.getByTestId('animated-emoji-display')).toBeTruthy();
    const container = screen.getByTestId('animated-emoji-display');
    expect(container.props.accessibilityLabel).toContain('Puzzle with 0 emoji clues');
  });

  it('disables animation when animateOnMount is false', () => {
    render(
      <AnimatedEmojiDisplay 
        emojis={mockEmojis} 
        testID="animated-emoji-display"
        animateOnMount={false}
      />
    );
    
    expect(screen.getByTestId('animated-emoji-display')).toBeTruthy();
  });
});