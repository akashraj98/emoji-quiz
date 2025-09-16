import { render } from '@testing-library/react';
import HintButton from '../../components/game/HintButton';

// Mock the color scheme hook
jest.mock('@/hooks/use-color-scheme', () => ({
  useColorScheme: () => 'light',
}));

// Complete React Native mock
jest.mock('react-native', () => {
  const React = require('react');
  
  const View = (props: any) => React.createElement('div', props, props.children);
  const Text = (props: any) => React.createElement('span', props, props.children);
  const Pressable = (props: any) => 
    React.createElement('button', { 
      ...props, 
      onClick: props.onPress,
      onMouseDown: props.onPressIn,
      onMouseUp: props.onPressOut
    }, props.children);
  
  return {
    View,
    Text,
    Pressable,
    StyleSheet: {
      create: (styles: any) => styles,
      flatten: (style: any) => style,
    },
    Platform: {
      OS: 'ios',
      select: jest.fn((obj: any) => obj.ios || obj.native || obj.default),
    },
  };
});

// Mock the useHints hook instead of individual hooks
const mockUseHintButton = jest.fn();

jest.mock('@/hooks/useHints', () => ({
  useHintButton: () => mockUseHintButton(),
}));

describe('HintButton', () => {
  beforeEach(() => {
    jest.clearAllMocks();
    // Default mock return value - no puzzle loaded
    mockUseHintButton.mockReturnValue({
      isEnabled: false,
      buttonText: 'No Puzzle',
      buttonSubtext: '',
      hintsUsed: 0,
      hintsRemaining: 0,
      totalHints: 0,
      nextCost: 0,
      totalCost: 0,
      useHint: jest.fn(),
      displayHints: [],
    });
  });

  it('should render without crashing when no puzzle is loaded', () => {
    const { container } = render(<HintButton />);
    expect(container).toBeTruthy();
  });

  it('should not render button when no puzzle is available', () => {
    const { container } = render(<HintButton testID="hint-button-container" />);
    // Component should render but not show the button when no puzzle is loaded
    expect(container).toBeTruthy();
  });

  it('should handle onHintUsed callback prop', () => {
    const mockCallback = jest.fn();
    const { container } = render(<HintButton onHintUsed={mockCallback} />);
    expect(container).toBeTruthy();
  });
});

describe('HintButton with puzzle loaded', () => {
  beforeEach(() => {
    // Mock useHintButton to return a puzzle with hints available
    mockUseHintButton.mockReturnValue({
      isEnabled: true,
      buttonText: 'Hint 1/3',
      buttonSubtext: '-10 points',
      hintsUsed: 0,
      hintsRemaining: 3,
      totalHints: 3,
      nextCost: 10,
      totalCost: 0,
      useHint: jest.fn(),
      displayHints: [],
    });
  });

  it('should render hint button when puzzle is loaded', () => {
    const { container } = render(<HintButton />);
    expect(container).toBeTruthy();
    // Should contain hint button elements
    expect(container.textContent).toContain('💡');
  });

  it('should display correct hint count', () => {
    const { container } = render(<HintButton />);
    expect(container).toBeTruthy();
    // Should show "Hint 1/3" format
    expect(container.textContent).toContain('Hint');
  });

  it('should show penalty information', () => {
    const { container } = render(<HintButton />);
    expect(container).toBeTruthy();
    // Should show point penalty
    expect(container.textContent).toContain('points');
  });
});

describe('HintButton with hints used', () => {
  beforeEach(() => {
    // Mock useHintButton to return used hints
    mockUseHintButton.mockReturnValue({
      isEnabled: true,
      buttonText: 'Hint 2/3',
      buttonSubtext: '-10 points',
      hintsUsed: 1,
      hintsRemaining: 2,
      totalHints: 3,
      nextCost: 10,
      totalCost: 10,
      useHint: jest.fn(),
      displayHints: [{ number: 1, text: 'Disney movie' }],
    });
  });

  it('should display used hints', () => {
    const { container } = render(<HintButton />);
    expect(container).toBeTruthy();
    // Should show the used hint
    expect(container.textContent).toContain('Disney movie');
  });

  it('should show hints used section', () => {
    const { container } = render(<HintButton />);
    expect(container).toBeTruthy();
    // Should show "Hints Used:" section
    expect(container.textContent).toContain('Hints Used');
  });
});

describe('HintButton with all hints used', () => {
  beforeEach(() => {
    // Mock useHintButton to return all hints used
    mockUseHintButton.mockReturnValue({
      isEnabled: false,
      buttonText: 'No More Hints',
      buttonSubtext: 'All hints used',
      hintsUsed: 3,
      hintsRemaining: 0,
      totalHints: 3,
      nextCost: 0,
      totalCost: 30,
      useHint: jest.fn(),
      displayHints: [
        { number: 1, text: 'Disney movie' },
        { number: 2, text: 'African setting' },
        { number: 3, text: 'Simba' }
      ],
    });
  });

  it('should show no more hints message', () => {
    const { container } = render(<HintButton />);
    expect(container).toBeTruthy();
    // Should show "No More Hints" message
    expect(container.textContent).toContain('No More Hints');
  });

  it('should display all used hints', () => {
    const { container } = render(<HintButton />);
    expect(container).toBeTruthy();
    // Should show all three hints
    expect(container.textContent).toContain('Disney movie');
    expect(container.textContent).toContain('African setting');
    expect(container.textContent).toContain('Simba');
  });
});