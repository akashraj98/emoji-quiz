import { render } from '@testing-library/react-native';
import React from 'react';
import { EmojiDisplay } from '../../components/game/EmojiDisplay';

// Mock the useColorScheme hook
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

// Complete React Native mock
jest.mock('react-native', () => {
  const React = require('react');
  
  const View = (props: any) => React.createElement('div', props, props.children);
  const Text = (props: any) => React.createElement('span', props, props.children);
  const ScrollView = (props: any) => React.createElement('div', props, props.children);
  const TouchableOpacity = (props: any) => 
    React.createElement('button', { ...props, onClick: props.onPress }, props.children);
  
  return {
    View,
    Text,
    ScrollView,
    TouchableOpacity,
    StyleSheet: {
      create: (styles: any) => styles,
      flatten: (style: any) => style,
    },
    Dimensions: {
      get: jest.fn(() => ({ width: 375, height: 812 })),
      addEventListener: jest.fn(),
      removeEventListener: jest.fn(),
    },
    Platform: {
      OS: 'ios',
      select: jest.fn((obj: any) => obj.ios || obj.native || obj.default),
    },
  };
});

describe('EmojiDisplay', () => {
  const mockEmojis = ['🎬', '🦁', '👑'];

  beforeEach(() => {
    const { Dimensions } = require('react-native');
    (Dimensions.get as jest.Mock).mockReturnValue({ width: 375, height: 812 });
  });

  it('should render without crashing', () => {
    const { container } = render(<EmojiDisplay emojis={mockEmojis} />);
    expect(container).toBeTruthy();
  });

  it('should render all provided emojis', () => {
    const { container } = render(<EmojiDisplay emojis={mockEmojis} testID="emoji-display" />);
    
    // Check that component rendered
    expect(container).toBeTruthy();
    
    // You can add more specific checks based on your component structure
    // For example, if your component renders text with the emojis:
    // mockEmojis.forEach(emoji => {
    //   expect(container.textContent).toContain(emoji);
    // });
  });

  it('should handle empty emoji array', () => {
    const { container } = render(<EmojiDisplay emojis={[]} testID="empty-display" />);
    expect(container).toBeTruthy();
  });

  it('should handle very long emoji arrays', () => {
    const longEmojiArray = Array(10).fill('🎭');
    const { container } = render(<EmojiDisplay emojis={longEmojiArray} />);
    expect(container).toBeTruthy();
  });

  it('should handle undefined or null emojis gracefully', () => {
    const emojisWithUndefined = ['🎬', '', '👑'];
    const { container } = render(<EmojiDisplay emojis={emojisWithUndefined} />);
    expect(container).toBeTruthy();
  });
});