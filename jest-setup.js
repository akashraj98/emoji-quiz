// Mock AsyncStorage
jest.mock('@react-native-async-storage/async-storage', () =>
  require('@react-native-async-storage/async-storage/jest/async-storage-mock')
);

// Mock react-native-reanimated
jest.mock('react-native-reanimated', () => {
  return {
    default: {
      createAnimatedComponent: (component) => component,
    },
    useSharedValue: (value) => ({ value }),
    useAnimatedStyle: (callback) => callback(),
    withTiming: (value) => value,
    withSequence: (...values) => values[values.length - 1],
    withDelay: (delay, value) => value,
    runOnJS: (callback) => callback,
  };
});

// Mock expo-haptics
jest.mock('expo-haptics', () => ({
  notificationAsync: jest.fn(),
  NotificationFeedbackType: {
    Success: 'success',
    Error: 'error',
  },
}));

// Mock React Native components for testing
jest.mock('react-native', () => {
  const React = require('react');
  
  const View = React.forwardRef((props, ref) => 
    React.createElement('div', { ...props, ref }, props.children)
  );
  const Text = React.forwardRef((props, ref) => 
    React.createElement('span', { ...props, ref }, props.children)
  );
  const ScrollView = React.forwardRef((props, ref) => 
    React.createElement('div', { ...props, ref }, props.children)
  );
  const TouchableOpacity = React.forwardRef((props, ref) => 
    React.createElement('button', { 
      ...props, 
      ref,
      onClick: props.onPress,
      disabled: props.disabled 
    }, props.children)
  );
  const TextInput = React.forwardRef((props, ref) => 
    React.createElement('input', { 
      ...props, 
      ref,
      onChange: (e) => props.onChangeText && props.onChangeText(e.target.value)
    })
  );
  
  return {
    View,
    Text,
    ScrollView,
    TouchableOpacity,
    TextInput,
    StyleSheet: {
      create: (styles) => styles,
      flatten: (style) => style,
    },
    Dimensions: {
      get: jest.fn(() => ({ width: 375, height: 812 })),
      addEventListener: jest.fn(),
      removeEventListener: jest.fn(),
    },
    Platform: {
      OS: 'ios',
      select: jest.fn((obj) => obj.ios || obj.native || obj.default),
    },
    Animated: {
      View: View,
      Text: Text,
      Value: jest.fn(() => ({
        setValue: jest.fn(),
        addListener: jest.fn(),
        removeListener: jest.fn(),
      })),
      timing: jest.fn(() => ({
        start: jest.fn(),
      })),
      sequence: jest.fn(),
      parallel: jest.fn(),
    },
  };
});

// Silence console warnings during tests
global.console = {
  ...console,
  warn: jest.fn(),
  error: jest.fn(),
};