import { Colors } from '@/constants/theme';
import { useColorScheme } from '@/hooks/use-color-scheme';
import { useHintButton } from '@/hooks/useHints';
import React, { useState } from 'react';
import { Platform, Pressable, StyleSheet, Text, View } from 'react-native';

interface HintButtonProps {
  onHintUsed?: (hint: string, hintsUsed: number) => void;
  testID?: string;
}

export function HintButton({ onHintUsed, testID }: HintButtonProps) {
  const colorScheme = useColorScheme();
  const colors = Colors[colorScheme ?? 'light'];
  const [isPressed, setIsPressed] = useState(false);
  
  const {
    isEnabled,
    buttonText,
    buttonSubtext,
    hintsUsed,
    nextCost,
    useHint,
    displayHints,
  } = useHintButton();

  // Don't render if no puzzle is loaded (when button is not available)
  if (buttonText === 'No Puzzle') {
    return null;
  }

  const handleHintPress = () => {
    if (!isEnabled) return;

    // Use the hint with validation and callbacks
    useHint(
      (hint: string, newHintsUsed: number, cost: number) => {
        // Call the provided callback
        onHintUsed?.(hint, newHintsUsed);
      },
      (reason: string) => {
        // Handle hint unavailable (could show a toast or alert)
        console.warn('Hint unavailable:', reason);
      }
    );
  };

  const dynamicStyles = StyleSheet.create({
    button: {
      backgroundColor: isEnabled 
        ? (isPressed ? colors.tint + '30' : colors.surface || colors.background)
        : colors.icon + '20',
      borderColor: isEnabled ? colors.tint : colors.icon,
      borderWidth: 2,
      borderRadius: 16,
      paddingVertical: 16,
      paddingHorizontal: 24,
      alignItems: 'center',
      justifyContent: 'center',
      minHeight: 72,
      // Use boxShadow for web compatibility
      ...(Platform.OS === 'web' ? {
        boxShadow: isEnabled 
          ? `0 4px 12px ${colors.tint}25`
          : `0 2px 6px ${colors.icon}15`,
      } : {
        shadowColor: isEnabled ? colors.tint : colors.icon,
        shadowOffset: {
          width: 0,
          height: isEnabled ? 4 : 2,
        },
        shadowOpacity: isEnabled ? 0.25 : 0.15,
        shadowRadius: isEnabled ? 8 : 4,
        elevation: isEnabled ? 6 : 2,
      }),
    },
    buttonText: {
      color: isEnabled ? colors.tint : colors.icon,
      fontSize: 18,
      fontWeight: '700',
      marginBottom: 4,
      letterSpacing: 0.3,
    },
    buttonSubtext: {
      color: isEnabled ? colors.tint + '80' : colors.icon + '60',
      fontSize: 14,
      fontWeight: '600',
    },
    hintsContainer: {
      marginTop: 20,
      padding: 16,
      backgroundColor: colors.surface || colors.background,
      borderRadius: 16,
      borderWidth: 1,
      borderColor: colors.border,
      shadowColor: colors.text,
      shadowOffset: { width: 0, height: 2 },
      shadowOpacity: 0.05,
      shadowRadius: 4,
      elevation: 2,
    },
    hintItem: {
      flexDirection: 'row',
      alignItems: 'center',
      marginBottom: 8,
      paddingVertical: 4,
    },
    hintNumber: {
      color: colors.tint,
      fontSize: 14,
      fontWeight: '600',
      marginRight: 8,
      minWidth: 20,
    },
    hintText: {
      color: colors.text,
      fontSize: 14,
      flex: 1,
      lineHeight: 20,
    },
    noHintsText: {
      color: colors.icon,
      fontSize: 14,
      fontStyle: 'italic',
      textAlign: 'center',
    },
  });

  return (
    <View testID={testID}>
      <Pressable
        style={dynamicStyles.button}
        onPress={handleHintPress}
        onPressIn={() => setIsPressed(true)}
        onPressOut={() => setIsPressed(false)}
        disabled={!isEnabled}
        testID="hint-button"
        accessibilityLabel={isEnabled ? `Get hint ${hintsUsed + 1}` : 'No more hints available'}
        accessibilityHint={isEnabled ? `Costs ${nextCost} points` : undefined}
      >
        <Text style={dynamicStyles.buttonText}>
          💡 {buttonText}
        </Text>
        <Text style={dynamicStyles.buttonSubtext}>
          {buttonSubtext}
        </Text>
      </Pressable>

      {/* Display used hints */}
      {displayHints.length > 0 && (
        <View style={dynamicStyles.hintsContainer} testID="hints-display">
          <Text style={[styles.hintsTitle, { color: colors.text }]}>
            Hints Used:
          </Text>
          {displayHints.map((hint: { number: number; text: string }) => (
            <View key={hint.number} style={dynamicStyles.hintItem} testID={`hint-${hint.number}`}>
              <Text style={dynamicStyles.hintNumber}>
                {hint.number}.
              </Text>
              <Text style={dynamicStyles.hintText}>
                {hint.text}
              </Text>
            </View>
          ))}
        </View>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  hintsTitle: {
    fontSize: 14,
    fontWeight: '600',
    marginBottom: 8,
  },
});

export default HintButton;