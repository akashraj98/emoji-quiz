import React from 'react';
import {
    Dimensions,
    StyleSheet,
    Text,
    TouchableOpacity,
    View
} from 'react-native';
import { Colors } from '../../constants/theme';
import { getDifficultyInfo } from '../../data/gameData';
import { Difficulty } from '../../data/types';
import { useColorScheme } from '../../hooks/use-color-scheme';

interface DifficultySelectorProps {
  selectedDifficulty: Difficulty | null;
  onDifficultySelect: (difficulty: Difficulty) => void;
  disabled?: boolean;
}

export function DifficultySelector({ 
  selectedDifficulty, 
  onDifficultySelect, 
  disabled = false 
}: DifficultySelectorProps) {
  const colorScheme = useColorScheme();
  const colors = Colors[colorScheme ?? 'light'];
  
  const difficulties = Object.values(Difficulty);
  const { width: screenWidth } = Dimensions.get('window');
  
  const styles = createStyles(colors, disabled);

  // Create accessibility announcements
  const getAccessibilityLabel = (difficulty: Difficulty, isSelected: boolean) => {
    const difficultyInfo = getDifficultyInfo(difficulty);
    const selectionState = isSelected ? 'selected' : 'not selected';
    return `${difficultyInfo.name} difficulty, ${selectionState}, ${difficultyInfo.multiplier}x multiplier, maximum score ${difficultyInfo.maxScore}`;
  };

  const getAccessibilityHint = (difficulty: Difficulty, isSelected: boolean) => {
    if (disabled) return 'Difficulty selection is currently disabled';
    if (isSelected) return 'This difficulty is currently selected';
    return `Double tap to select ${getDifficultyInfo(difficulty).name} difficulty`;
  };

  return (
    <View 
      style={styles.container}
      accessible={true}
      accessibilityRole="radiogroup"
      accessibilityLabel="Difficulty selection"
      accessibilityHint="Choose your preferred difficulty level"
    >
      <Text 
        style={styles.title}
        accessible={true}
        accessibilityRole="header"
        allowFontScaling={true}
      >
        Select Difficulty
      </Text>
      
      <View style={styles.optionsContainer}>
        {difficulties.map((difficulty) => {
          const difficultyInfo = getDifficultyInfo(difficulty);
          const isSelected = selectedDifficulty === difficulty;
          
          return (
            <TouchableOpacity
              key={difficulty}
              style={[
                styles.difficultyOption,
                isSelected && styles.selectedOption,
                disabled && styles.disabledOption,
              ]}
              onPress={() => !disabled && onDifficultySelect(difficulty)}
              disabled={disabled}
              activeOpacity={0.7}
              accessible={true}
              accessibilityRole="radio"
              accessibilityLabel={getAccessibilityLabel(difficulty, isSelected)}
              accessibilityHint={getAccessibilityHint(difficulty, isSelected)}
              accessibilityState={{ 
                disabled,
                selected: isSelected,
                checked: isSelected
              }}
            >
              <View style={styles.optionContent}>
                {/* Difficulty Emoji and Name */}
                <View style={styles.headerRow}>
                  <Text style={styles.difficultyEmoji}>{difficultyInfo.emoji}</Text>
                  <Text 
                  style={[
                    styles.difficultyName,
                    isSelected && styles.selectedText
                  ]}
                  accessible={false}
                  allowFontScaling={true}
                >
                  {difficultyInfo.name}
                </Text>
                </View>
                
                {/* Description */}
                <Text style={[
                  styles.description,
                  isSelected && styles.selectedDescription
                ]}>
                  {difficultyInfo.description}
                </Text>
                
                {/* Scoring Information */}
                <View style={styles.scoringInfo}>
                  <View style={styles.scoringRow}>
                    <Text style={[
                      styles.scoringLabel,
                      isSelected && styles.selectedText
                    ]}>
                      Multiplier:
                    </Text>
                    <Text style={[
                      styles.scoringValue,
                      isSelected && styles.selectedText
                    ]}>
                      {difficultyInfo.multiplier}x
                    </Text>
                  </View>
                  
                  <View style={styles.scoringRow}>
                    <Text style={[
                      styles.scoringLabel,
                      isSelected && styles.selectedText
                    ]}>
                      Max Score:
                    </Text>
                    <Text style={[
                      styles.scoringValue,
                      isSelected && styles.selectedText
                    ]}>
                      {difficultyInfo.maxScore}
                    </Text>
                  </View>
                </View>
                
                {/* Selection Indicator */}
                {isSelected && (
                  <View style={styles.selectionIndicator}>
                    <Text style={styles.checkmark}>✓</Text>
                  </View>
                )}
              </View>
            </TouchableOpacity>
          );
        })}
      </View>
      
      {/* Selected Difficulty Summary */}
      {selectedDifficulty && (
        <View style={styles.summaryContainer}>
          <Text style={styles.summaryTitle}>Selected:</Text>
          <Text style={styles.summaryText}>
            {getDifficultyInfo(selectedDifficulty).name} - {getDifficultyInfo(selectedDifficulty).multiplier}x multiplier
          </Text>
        </View>
      )}
    </View>
  );
}

function createStyles(colors: typeof Colors.light, disabled: boolean) {
  return StyleSheet.create({
    container: {
      width: '100%',
      opacity: disabled ? 0.6 : 1,
    },
    title: {
      fontSize: 20,
      fontWeight: '600',
      color: colors.text,
      textAlign: 'center',
      marginBottom: 20,
    },
    optionsContainer: {
      gap: 12,
    },
    difficultyOption: {
      backgroundColor: colors.background,
      borderRadius: 12,
      padding: 16,
      borderWidth: 2,
      borderColor: colors.icon + '30',
      shadowColor: '#000',
      shadowOffset: {
        width: 0,
        height: 1,
      },
      shadowOpacity: 0.1,
      shadowRadius: 2,
      elevation: 2,
    },
    selectedOption: {
      borderColor: colors.tint,
      backgroundColor: colors.tint + '10',
    },
    disabledOption: {
      opacity: 0.5,
    },
    optionContent: {
      position: 'relative',
    },
    headerRow: {
      flexDirection: 'row',
      alignItems: 'center',
      marginBottom: 8,
      gap: 8,
    },
    difficultyEmoji: {
      fontSize: 24,
    },
    difficultyName: {
      fontSize: 18,
      fontWeight: '600',
      color: colors.text,
    },
    selectedText: {
      color: colors.tint,
    },
    description: {
      fontSize: 14,
      color: colors.icon,
      marginBottom: 12,
      lineHeight: 20,
    },
    selectedDescription: {
      color: colors.text,
    },
    scoringInfo: {
      gap: 4,
    },
    scoringRow: {
      flexDirection: 'row',
      justifyContent: 'space-between',
      alignItems: 'center',
    },
    scoringLabel: {
      fontSize: 12,
      color: colors.icon,
      fontWeight: '500',
    },
    scoringValue: {
      fontSize: 12,
      color: colors.text,
      fontWeight: '600',
    },
    selectionIndicator: {
      position: 'absolute',
      top: 0,
      right: 0,
      backgroundColor: colors.tint,
      borderRadius: 12,
      width: 24,
      height: 24,
      justifyContent: 'center',
      alignItems: 'center',
    },
    checkmark: {
      color: 'white',
      fontSize: 14,
      fontWeight: 'bold',
    },
    summaryContainer: {
      marginTop: 20,
      padding: 16,
      backgroundColor: colors.tint + '10',
      borderRadius: 8,
      borderWidth: 1,
      borderColor: colors.tint + '30',
    },
    summaryTitle: {
      fontSize: 14,
      fontWeight: '600',
      color: colors.text,
      marginBottom: 4,
    },
    summaryText: {
      fontSize: 14,
      color: colors.tint,
      fontWeight: '500',
    },
  });
}