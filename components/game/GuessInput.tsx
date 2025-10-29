import { Colors } from '@/constants/theme';
import { useColorScheme } from '@/hooks/use-color-scheme';
import { validateAnswer } from '@/utils/validation';
import React, { useRef, useState } from 'react';
import {
    ActivityIndicator,
    Keyboard,
    Platform,
    Pressable,
    StyleSheet,
    Text,
    TextInput,
    View
} from 'react-native';

interface GuessInputProps {
  correctAnswer: string;
  onSubmit: (answer: string, isCorrect: boolean) => void;
  disabled?: boolean;
  placeholder?: string;
  testID?: string;
}

export function GuessInput({
  correctAnswer,
  onSubmit,
  disabled = false,
  placeholder = "Enter your guess...",
  testID
}: GuessInputProps) {
  const colorScheme = useColorScheme();
  const colors = Colors[colorScheme ?? 'light'];
  
  const [inputValue, setInputValue] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const inputRef = useRef<TextInput>(null);

  const handleInputChange = (text: string) => {
    setInputValue(text);
    // Clear error when user starts typing
    if (error) {
      setError(null);
    }
  };

  const handleSubmit = async () => {
    if (isLoading || disabled) return;

    // Validate input is not empty
    if (!inputValue.trim()) {
      setError('Please enter your guess');
      return;
    }

    setIsLoading(true);
    setError(null);

    try {
      // Simulate slight delay for better UX
      await new Promise(resolve => setTimeout(resolve, 300));

      // Validate the answer
      const validation = validateAnswer(inputValue, correctAnswer);
      
      if (validation.error) {
        setError(validation.error);
        setIsLoading(false);
        return;
      }

      // Call the onSubmit callback with the result
      onSubmit(validation.normalizedAnswer || inputValue, validation.isValid);
      
      // Clear input if correct, keep it if incorrect for retry
      if (validation.isValid) {
        setInputValue('');
        Keyboard.dismiss();
      }
      
    } catch (err) {
      setError('Something went wrong. Please try again.');
      console.error('Error validating answer:', err);
    } finally {
      setIsLoading(false);
    }
  };

  const handleKeyPress = (event: any) => {
    if (event.nativeEvent.key === 'Enter') {
      handleSubmit();
    }
  };

  const dynamicStyles = StyleSheet.create({
    container: {
      backgroundColor: colors.surface || colors.background,
      borderRadius: 20,
      padding: 20,
      marginHorizontal: 20,
      marginVertical: 16,
      ...(Platform.OS === 'web' ? {
        boxShadow: `0 4px 12px ${colors.text}15`,
      } : {
        shadowColor: colors.tint,
        shadowOffset: {
          width: 0,
          height: 4,
        },
        shadowOpacity: 0.15,
        shadowRadius: 8,
        elevation: 6,
      }),
      borderWidth: 1,
      borderColor: colors.border,
    },
    inputContainer: {
      flexDirection: 'row',
      alignItems: 'center',
      gap: 16,
    },
    textInput: {
      flex: 1,
      height: 56,
      borderWidth: 2,
      borderColor: error ? colors.error : colors.border,
      borderRadius: 16,
      paddingHorizontal: 20,
      fontSize: 18,
      color: colors.text,
      backgroundColor: colors.background,
      fontWeight: '500',
      shadowColor: colors.text,
      shadowOffset: { width: 0, height: 1 },
      shadowOpacity: 0.05,
      shadowRadius: 2,
      elevation: 1,
    },
    textInputFocused: {
      borderColor: colors.tint,
      shadowColor: colors.tint,
      shadowOpacity: 0.2,
    },
    submitButton: {
      height: 56,
      paddingHorizontal: 24,
      backgroundColor: colors.tint,
      borderRadius: 16,
      justifyContent: 'center',
      alignItems: 'center',
      minWidth: 100,
      shadowColor: colors.tint,
      shadowOffset: { width: 0, height: 4 },
      shadowOpacity: 0.3,
      shadowRadius: 8,
      elevation: 6,
    },
    submitButtonDisabled: {
      backgroundColor: colors.icon + '40',
      shadowOpacity: 0.1,
    },
    submitButtonText: {
      color: '#fff',
      fontSize: 18,
      fontWeight: '700',
      letterSpacing: 0.3,
    },
    submitButtonTextDisabled: {
      color: colors.icon,
    },
    errorText: {
      color: '#ff4444',
      fontSize: 14,
      marginTop: 8,
      textAlign: 'center',
    },
    loadingContainer: {
      flexDirection: 'row',
      alignItems: 'center',
      gap: 8,
    },
    loadingText: {
      color: '#fff',
      fontSize: 16,
      fontWeight: '600',
    },
  });

  const isSubmitDisabled = disabled || isLoading || !inputValue.trim();

  return (
    <View style={dynamicStyles.container} testID={testID}>
      <View style={dynamicStyles.inputContainer}>
        <TextInput
          ref={inputRef}
          style={[
            dynamicStyles.textInput,
            inputRef.current?.isFocused() && dynamicStyles.textInputFocused
          ]}
          value={inputValue}
          onChangeText={handleInputChange}
          onKeyPress={handleKeyPress}
          placeholder={placeholder}
          placeholderTextColor={colors.icon}
          autoCapitalize="words"
          autoCorrect={false}
          spellCheck={false}
          returnKeyType="done"
          onSubmitEditing={handleSubmit}
          editable={!disabled && !isLoading}
          testID={testID ? `${testID}-input` : undefined}
          accessibilityLabel="Guess input field"
          accessibilityHint="Enter your guess for the emoji puzzle"
        />
        
        <Pressable
          style={[
            dynamicStyles.submitButton,
            isSubmitDisabled && dynamicStyles.submitButtonDisabled
          ]}
          onPress={handleSubmit}
          disabled={isSubmitDisabled}
          testID={testID ? `${testID}-submit-button` : undefined}
          accessibilityLabel="Submit guess"
          accessibilityHint="Submit your answer"
          accessibilityState={{ disabled: isSubmitDisabled }}
        >
          {isLoading ? (
            <View style={dynamicStyles.loadingContainer}>
              <ActivityIndicator size="small" color="#fff" />
              <Text style={dynamicStyles.loadingText}>...</Text>
            </View>
          ) : (
            <Text
              style={[
                dynamicStyles.submitButtonText,
                isSubmitDisabled && dynamicStyles.submitButtonTextDisabled
              ]}
            >
              Submit
            </Text>
          )}
        </Pressable>
      </View>
      
      {error && (
        <Text 
          style={dynamicStyles.errorText}
          testID={testID ? `${testID}-error` : undefined}
          accessibilityLiveRegion="polite"
        >
          {error}
        </Text>
      )}
    </View>
  );
}