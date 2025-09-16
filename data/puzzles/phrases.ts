import { Category, Difficulty, Puzzle } from '../types';

/**
 * Phrase puzzles organized by difficulty level
 * Each puzzle contains emojis that represent a common phrase, idiom, or saying
 */

// Easy difficulty phrases - well-known sayings and simple phrases
const easyPhrases: Omit<Puzzle, 'category' | 'difficulty'>[] = [
  {
    id: 'phrase_easy_1',
    emojis: ['🍎', '👨‍⚕️'],
    answer: 'An Apple a Day Keeps the Doctor Away',
    hints: ['Health advice', 'Fruit and medicine', 'Daily habit for wellness']
  },
  {
    id: 'phrase_easy_2',
    emojis: ['🐦', '✋'],
    answer: 'A Bird in the Hand',
    hints: ['Better than two in the bush', 'Something certain vs uncertain', 'Proverb about value']
  },
  {
    id: 'phrase_easy_3',
    emojis: ['🌧️', '🐱', '🐶'],
    answer: 'Raining Cats and Dogs',
    hints: ['Heavy rainfall', 'Weather idiom', 'Pets falling from sky']
  },
  {
    id: 'phrase_easy_4',
    emojis: ['🍰', '🎂'],
    answer: 'Piece of Cake',
    hints: ['Very easy task', 'Simple to do', 'Sweet and effortless']
  },
  {
    id: 'phrase_easy_5',
    emojis: ['🐝', '🦵'],
    answer: 'Bees Knees',
    hints: ['Something excellent', '1920s slang', 'Top quality']
  },
  {
    id: 'phrase_easy_6',
    emojis: ['🥶', '🦶'],
    answer: 'Cold Feet',
    hints: ['Getting nervous', 'Last minute doubts', 'Wedding jitters']
  },
  {
    id: 'phrase_easy_7',
    emojis: ['🔥', '🧠'],
    answer: 'Hot Head',
    hints: ['Quick to anger', 'Temperamental person', 'Easily provoked']
  },
  {
    id: 'phrase_easy_8',
    emojis: ['💔'],
    answer: 'Broken Heart',
    hints: ['Emotional pain', 'Love lost', 'Romantic sadness']
  },
  {
    id: 'phrase_easy_9',
    emojis: ['👁️', '🍎'],
    answer: 'Apple of My Eye',
    hints: ['Someone precious', 'Beloved person', 'Most cherished']
  },
  {
    id: 'phrase_easy_10',
    emojis: ['🌟', '👁️'],
    answer: 'Starry Eyed',
    hints: ['Overly optimistic', 'Dreamy and hopeful', 'Romantic idealism']
  }
];

// Medium difficulty phrases - more complex idioms and expressions
const mediumPhrases: Omit<Puzzle, 'category' | 'difficulty'>[] = [
  {
    id: 'phrase_medium_1',
    emojis: ['🐘', '🏠'],
    answer: 'Elephant in the Room',
    hints: ['Obvious problem ignored', 'Uncomfortable truth', 'Big issue nobody mentions']
  },
  {
    id: 'phrase_medium_2',
    emojis: ['🥄', '🍯'],
    answer: 'Spoonful of Sugar',
    hints: ['Makes medicine go down', 'Mary Poppins advice', 'Sweetening bitter tasks']
  },
  {
    id: 'phrase_medium_3',
    emojis: ['🌙', '🐄'],
    answer: 'Once in a Blue Moon',
    hints: ['Very rarely', 'Infrequent occurrence', 'Astronomical rarity']
  },
  {
    id: 'phrase_medium_4',
    emojis: ['🐂', '🏪'],
    answer: 'Bull in a China Shop',
    hints: ['Clumsy person', 'Destructive behavior', 'Lack of finesse']
  },
  {
    id: 'phrase_medium_5',
    emojis: ['🐟', '💧'],
    answer: 'Fish Out of Water',
    hints: ['Uncomfortable situation', 'Out of place', 'Unfamiliar environment']
  },
  {
    id: 'phrase_medium_6',
    emojis: ['🐎', '💰'],
    answer: 'Dont Look a Gift Horse in the Mouth',
    hints: ['Accept gifts graciously', 'Dont question generosity', 'Be grateful for presents']
  },
  {
    id: 'phrase_medium_7',
    emojis: ['🍒', '🎂'],
    answer: 'Cherry on Top',
    hints: ['Perfect finishing touch', 'Final nice addition', 'Sweet completion']
  },
  {
    id: 'phrase_medium_8',
    emojis: ['🐸', '👑'],
    answer: 'Kiss a Frog',
    hints: ['Take a chance on someone', 'Fairy tale reference', 'Look past appearances']
  },
  {
    id: 'phrase_medium_9',
    emojis: ['🥒', '🧊'],
    answer: 'Cool as a Cucumber',
    hints: ['Very calm', 'Composed under pressure', 'Unflappable demeanor']
  },
  {
    id: 'phrase_medium_10',
    emojis: ['🦆', '💧'],
    answer: 'Water Off a Ducks Back',
    hints: ['Criticism doesnt stick', 'Resilient to negativity', 'Unaffected by comments']
  }
];

// Hard difficulty phrases - abstract or less common expressions
const hardPhrases: Omit<Puzzle, 'category' | 'difficulty'>[] = [
  {
    id: 'phrase_hard_1',
    emojis: ['🌊', '⛵'],
    answer: 'Missed the Boat',
    hints: ['Lost opportunity', 'Too late to participate', 'Failed to act in time']
  },
  {
    id: 'phrase_hard_2',
    emojis: ['🔥', '🍳'],
    answer: 'Out of the Frying Pan Into the Fire',
    hints: ['Bad to worse situation', 'Escaping one problem for another', 'No improvement in circumstances']
  },
  {
    id: 'phrase_hard_3',
    emojis: ['🌙', '🌞'],
    answer: 'Between the Moon and the Sun',
    hints: ['Impossible position', 'Caught in the middle', 'Difficult choice']
  },
  {
    id: 'phrase_hard_4',
    emojis: ['🎭', '🎪'],
    answer: 'The Show Must Go On',
    hints: ['Continue despite problems', 'Persevere through difficulties', 'Professional dedication']
  },
  {
    id: 'phrase_hard_5',
    emojis: ['🌪️', '🫖'],
    answer: 'Tempest in a Teapot',
    hints: ['Much ado about nothing', 'Overreaction to small issue', 'Storm in a teacup']
  },
  {
    id: 'phrase_hard_6',
    emojis: ['🎯', '🌙'],
    answer: 'Shoot for the Moon',
    hints: ['Aim high', 'Set ambitious goals', 'Dream big']
  },
  {
    id: 'phrase_hard_7',
    emojis: ['🍋', '🥤'],
    answer: 'When Life Gives You Lemons',
    hints: ['Make lemonade', 'Turn problems into opportunities', 'Positive attitude toward setbacks']
  },
  {
    id: 'phrase_hard_8',
    emojis: ['🌈', '🏺'],
    answer: 'Pot of Gold at the End of the Rainbow',
    hints: ['Elusive reward', 'Impossible dream', 'Mythical treasure']
  },
  {
    id: 'phrase_hard_9',
    emojis: ['🎲', '🎰'],
    answer: 'Roll the Dice',
    hints: ['Take a chance', 'Gamble on outcome', 'Accept uncertainty']
  },
  {
    id: 'phrase_hard_10',
    emojis: ['🌊', '🏄'],
    answer: 'Go with the Flow',
    hints: ['Accept circumstances', 'Adapt to situations', 'Dont fight the current']
  }
];

/**
 * Complete phrase puzzles with category and difficulty assigned
 */
export const phrasePuzzles: Puzzle[] = [
  ...easyPhrases.map(puzzle => ({
    ...puzzle,
    category: Category.PHRASES,
    difficulty: Difficulty.EASY
  })),
  ...mediumPhrases.map(puzzle => ({
    ...puzzle,
    category: Category.PHRASES,
    difficulty: Difficulty.MEDIUM
  })),
  ...hardPhrases.map(puzzle => ({
    ...puzzle,
    category: Category.PHRASES,
    difficulty: Difficulty.HARD
  }))
];

/**
 * Get phrase puzzles by difficulty level
 */
export function getPhrasesByDifficulty(difficulty: Difficulty): Puzzle[] {
  return phrasePuzzles.filter(puzzle => puzzle.difficulty === difficulty);
}

/**
 * Get a random phrase puzzle by difficulty
 */
export function getRandomPhrasePuzzle(difficulty: Difficulty): Puzzle | null {
  const puzzles = getPhrasesByDifficulty(difficulty);
  if (puzzles.length === 0) return null;
  
  const randomIndex = Math.floor(Math.random() * puzzles.length);
  return puzzles[randomIndex];
}

/**
 * Validate phrase puzzle data integrity
 */
export function validatePhrasePuzzles(): { isValid: boolean; errors: string[] } {
  const errors: string[] = [];
  
  // Check that we have puzzles for each difficulty
  const easyCount = getPhrasesByDifficulty(Difficulty.EASY).length;
  const mediumCount = getPhrasesByDifficulty(Difficulty.MEDIUM).length;
  const hardCount = getPhrasesByDifficulty(Difficulty.HARD).length;
  
  if (easyCount === 0) errors.push('No easy phrase puzzles found');
  if (mediumCount === 0) errors.push('No medium phrase puzzles found');
  if (hardCount === 0) errors.push('No hard phrase puzzles found');
  
  // Check for duplicate IDs
  const ids = phrasePuzzles.map(p => p.id);
  const uniqueIds = new Set(ids);
  if (ids.length !== uniqueIds.size) {
    errors.push('Duplicate puzzle IDs found in phrase puzzles');
  }
  
  // Validate each puzzle structure
  phrasePuzzles.forEach((puzzle, index) => {
    if (!puzzle.id || puzzle.id.trim() === '') {
      errors.push(`Puzzle at index ${index} has invalid ID`);
    }
    
    if (!puzzle.emojis || puzzle.emojis.length === 0) {
      errors.push(`Puzzle ${puzzle.id} has no emojis`);
    }
    
    if (!puzzle.answer || puzzle.answer.trim() === '') {
      errors.push(`Puzzle ${puzzle.id} has no answer`);
    }
    
    if (!puzzle.hints || puzzle.hints.length === 0) {
      errors.push(`Puzzle ${puzzle.id} has no hints`);
    }
    
    if (puzzle.category !== Category.PHRASES) {
      errors.push(`Puzzle ${puzzle.id} has incorrect category`);
    }
  });
  
  return {
    isValid: errors.length === 0,
    errors
  };
}