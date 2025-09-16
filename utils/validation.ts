import { Category, Difficulty, Puzzle, ValidationResult } from '../data/types';

/**
 * Normalizes user input for answer comparison
 * Removes extra whitespace, converts to lowercase, removes special characters
 */
export function normalizeAnswer(answer: string): string {
  return answer
    .trim()
    .toLowerCase()
    .replace(/[^\w\s]/g, '') // Remove special characters except spaces
    .replace(/\s+/g, ' '); // Replace multiple spaces with single space
}

/**
 * Validates a user's answer against the correct answer
 * Supports fuzzy matching for close answers
 */
export function validateAnswer(userAnswer: string, correctAnswer: string): ValidationResult {
  if (!userAnswer || !correctAnswer) {
    return {
      isValid: false,
      error: 'Answer cannot be empty'
    };
  }

  const normalizedUser = normalizeAnswer(userAnswer);
  const normalizedCorrect = normalizeAnswer(correctAnswer);

  // Exact match
  if (normalizedUser === normalizedCorrect) {
    return {
      isValid: true,
      normalizedAnswer: normalizedUser
    };
  }

  // Check for partial matches (at least 80% similarity for fuzzy matching)
  const similarity = calculateSimilarity(normalizedUser, normalizedCorrect);
  if (similarity >= 0.8) {
    return {
      isValid: true,
      normalizedAnswer: normalizedUser
    };
  }

  return {
    isValid: false,
    normalizedAnswer: normalizedUser
  };
}

/**
 * Calculates similarity between two strings using Levenshtein distance
 */
function calculateSimilarity(str1: string, str2: string): number {
  const longer = str1.length > str2.length ? str1 : str2;
  const shorter = str1.length > str2.length ? str2 : str1;

  if (longer.length === 0) {
    return 1.0;
  }

  const distance = levenshteinDistance(longer, shorter);
  return (longer.length - distance) / longer.length;
}

/**
 * Calculates Levenshtein distance between two strings
 */
function levenshteinDistance(str1: string, str2: string): number {
  const matrix = Array(str2.length + 1).fill(null).map(() => Array(str1.length + 1).fill(null));

  for (let i = 0; i <= str1.length; i++) {
    matrix[0][i] = i;
  }

  for (let j = 0; j <= str2.length; j++) {
    matrix[j][0] = j;
  }

  for (let j = 1; j <= str2.length; j++) {
    for (let i = 1; i <= str1.length; i++) {
      const indicator = str1[i - 1] === str2[j - 1] ? 0 : 1;
      matrix[j][i] = Math.min(
        matrix[j][i - 1] + 1, // deletion
        matrix[j - 1][i] + 1, // insertion
        matrix[j - 1][i - 1] + indicator // substitution
      );
    }
  }

  return matrix[str2.length][str1.length];
}

/**
 * Validates puzzle data structure
 */
export function validatePuzzle(puzzle: any): puzzle is Puzzle {
  if (!puzzle || typeof puzzle !== 'object') {
    return false;
  }

  // Check required fields
  if (!puzzle.id || typeof puzzle.id !== 'string') {
    return false;
  }

  if (!Array.isArray(puzzle.emojis) || puzzle.emojis.length === 0) {
    return false;
  }

  if (!puzzle.answer || typeof puzzle.answer !== 'string') {
    return false;
  }

  if (!Object.values(Category).includes(puzzle.category)) {
    return false;
  }

  if (!Object.values(Difficulty).includes(puzzle.difficulty)) {
    return false;
  }

  if (!Array.isArray(puzzle.hints)) {
    return false;
  }

  // Validate emojis are strings
  if (!puzzle.emojis.every((emoji: any) => typeof emoji === 'string')) {
    return false;
  }

  // Validate hints are strings
  if (!puzzle.hints.every((hint: any) => typeof hint === 'string')) {
    return false;
  }

  return true;
}

/**
 * Validates an array of puzzles
 */
export function validatePuzzleArray(puzzles: any[]): puzzles is Puzzle[] {
  if (!Array.isArray(puzzles)) {
    return false;
  }

  return puzzles.every(validatePuzzle);
}

/**
 * Validates category enum value
 */
export function isValidCategory(category: any): category is Category {
  return Object.values(Category).includes(category);
}

/**
 * Validates difficulty enum value
 */
export function isValidDifficulty(difficulty: any): difficulty is Difficulty {
  return Object.values(Difficulty).includes(difficulty);
}