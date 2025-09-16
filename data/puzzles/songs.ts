import { Category, Difficulty, Puzzle } from '../types';

/**
 * Song puzzles organized by difficulty level
 * Each puzzle contains emojis that represent a popular song title
 */

// Easy difficulty songs - well-known, straightforward emoji representations
const easySongs: Omit<Puzzle, 'category' | 'difficulty'>[] = [
  {
    id: 'song_easy_1',
    emojis: ['🌈'],
    answer: 'Rainbow',
    hints: ['Kacey Musgraves song', 'Colors after rain', 'Golden Hour album']
  },
  {
    id: 'song_easy_2',
    emojis: ['🔥', '❤️'],
    answer: 'Burning Love',
    hints: ['Elvis Presley hit', 'Passionate feeling', 'Hot romance']
  },
  {
    id: 'song_easy_3',
    emojis: ['☀️'],
    answer: 'Sunshine',
    hints: ['Bright and warm', 'Weather song', 'Happy feeling']
  },
  {
    id: 'song_easy_4',
    emojis: ['💎', '☁️'],
    answer: 'Diamonds',
    hints: ['Rihanna hit', 'Shine bright like a...', 'Precious stones']
  },
  {
    id: 'song_easy_5',
    emojis: ['🌙'],
    answer: 'Moon River',
    hints: ['Audrey Hepburn song', 'Breakfast at Tiffanys', 'Flowing water']
  },
  {
    id: 'song_easy_6',
    emojis: ['⭐'],
    answer: 'Starlight',
    hints: ['Muse song', 'Night sky', 'Celestial bodies']
  },
  {
    id: 'song_easy_7',
    emojis: ['🌊'],
    answer: 'Ocean Eyes',
    hints: ['Billie Eilish song', 'Blue water', 'Deep gaze']
  },
  {
    id: 'song_easy_8',
    emojis: ['🎵', '❤️'],
    answer: 'Love Song',
    hints: ['Sara Bareilles hit', 'Musical romance', 'Romantic melody']
  },
  {
    id: 'song_easy_9',
    emojis: ['🌹'],
    answer: 'Roses',
    hints: ['OutKast song', 'Red flowers', 'Romantic gesture']
  },
  {
    id: 'song_easy_10',
    emojis: ['⚡'],
    answer: 'Thunder',
    hints: ['Imagine Dragons song', 'Storm sound', 'Lightning companion']
  }
];

// Medium difficulty songs - require more thought or cultural knowledge
const mediumSongs: Omit<Puzzle, 'category' | 'difficulty'>[] = [
  {
    id: 'song_medium_1',
    emojis: ['🏨', '🌴'],
    answer: 'Hotel California',
    hints: ['Eagles classic', 'You can check out any time you like', 'West coast state']
  },
  {
    id: 'song_medium_2',
    emojis: ['🚂', '💔'],
    answer: 'Crazy Train',
    hints: ['Ozzy Osbourne hit', 'All aboard!', 'Mental health metaphor']
  },
  {
    id: 'song_medium_3',
    emojis: ['🎭', '👑'],
    answer: 'Bohemian Rhapsody',
    hints: ['Queen masterpiece', 'Freddie Mercury', 'Opera rock']
  },
  {
    id: 'song_medium_4',
    emojis: ['🌃', '🕺'],
    answer: 'Dancing Queen',
    hints: ['ABBA hit', 'Disco era', 'Saturday night fever']
  },
  {
    id: 'song_medium_5',
    emojis: ['🎸', '🔥'],
    answer: 'Burning Down the House',
    hints: ['Talking Heads song', 'Destructive metaphor', 'New wave classic']
  },
  {
    id: 'song_medium_6',
    emojis: ['🌪️', '👁️'],
    answer: 'Eye of the Tiger',
    hints: ['Survivor hit', 'Rocky theme', 'Fighting spirit']
  },
  {
    id: 'song_medium_7',
    emojis: ['🎯', '💘'],
    answer: 'Shot Through the Heart',
    hints: ['Bon Jovi song', 'Cupids arrow', 'Love struck']
  },
  {
    id: 'song_medium_8',
    emojis: ['🌉', '💧'],
    answer: 'Bridge Over Troubled Water',
    hints: ['Simon and Garfunkel', 'Helping hand', 'Crossing difficulties']
  },
  {
    id: 'song_medium_9',
    emojis: ['🎪', '🤡'],
    answer: 'Send in the Clowns',
    hints: ['Stephen Sondheim', 'Musical theater', 'Ironic situation']
  },
  {
    id: 'song_medium_10',
    emojis: ['🚗', '🛣️'],
    answer: 'Life in the Fast Lane',
    hints: ['Eagles song', 'High speed living', 'Dangerous lifestyle']
  }
];

// Hard difficulty songs - abstract representations or less obvious connections
const hardSongs: Omit<Puzzle, 'category' | 'difficulty'>[] = [
  {
    id: 'song_hard_1',
    emojis: ['🌀', '🎭'],
    answer: 'Comfortably Numb',
    hints: ['Pink Floyd classic', 'The Wall album', 'Emotional detachment']
  },
  {
    id: 'song_hard_2',
    emojis: ['🔔', '😢'],
    answer: 'The Sound of Silence',
    hints: ['Simon and Garfunkel', 'Hello darkness my old friend', 'Communication breakdown']
  },
  {
    id: 'song_hard_3',
    emojis: ['🎲', '🌙'],
    answer: 'Bad Moon Rising',
    hints: ['Creedence Clearwater Revival', 'Ominous feeling', 'Trouble ahead']
  },
  {
    id: 'song_hard_4',
    emojis: ['🕳️', '👨'],
    answer: 'The Man in Black',
    hints: ['Johnny Cash', 'Dark clothing', 'Country legend']
  },
  {
    id: 'song_hard_5',
    emojis: ['🎪', '🎨'],
    answer: 'Paint It Black',
    hints: ['Rolling Stones', 'Dark colors', 'Vietnam War era']
  },
  {
    id: 'song_hard_6',
    emojis: ['🌊', '🍷'],
    answer: 'Red Red Wine',
    hints: ['UB40 cover', 'Neil Diamond original', 'Alcoholic beverage']
  },
  {
    id: 'song_hard_7',
    emojis: ['🎯', '🌹'],
    answer: 'Every Rose Has Its Thorn',
    hints: ['Poison ballad', 'Beauty and pain', 'Hair metal classic']
  },
  {
    id: 'song_hard_8',
    emojis: ['🌪️', '🏠'],
    answer: 'House of the Rising Sun',
    hints: ['The Animals', 'New Orleans setting', 'Traditional folk song']
  },
  {
    id: 'song_hard_9',
    emojis: ['🎭', '💀'],
    answer: 'Mask Off',
    hints: ['Future rap hit', 'Revealing true self', 'Hip-hop anthem']
  },
  {
    id: 'song_hard_10',
    emojis: ['🌙', '🚶'],
    answer: 'Moonwalk',
    hints: ['Michael Jackson move', 'Backwards dance', 'Smooth criminal']
  }
];

/**
 * Complete song puzzles with category and difficulty assigned
 */
export const songPuzzles: Puzzle[] = [
  ...easySongs.map(puzzle => ({
    ...puzzle,
    category: Category.SONGS,
    difficulty: Difficulty.EASY
  })),
  ...mediumSongs.map(puzzle => ({
    ...puzzle,
    category: Category.SONGS,
    difficulty: Difficulty.MEDIUM
  })),
  ...hardSongs.map(puzzle => ({
    ...puzzle,
    category: Category.SONGS,
    difficulty: Difficulty.HARD
  }))
];

/**
 * Get song puzzles by difficulty level
 */
export function getSongsByDifficulty(difficulty: Difficulty): Puzzle[] {
  return songPuzzles.filter(puzzle => puzzle.difficulty === difficulty);
}

/**
 * Get a random song puzzle by difficulty
 */
export function getRandomSongPuzzle(difficulty: Difficulty): Puzzle | null {
  const puzzles = getSongsByDifficulty(difficulty);
  if (puzzles.length === 0) return null;
  
  const randomIndex = Math.floor(Math.random() * puzzles.length);
  return puzzles[randomIndex];
}

/**
 * Validate song puzzle data integrity
 */
export function validateSongPuzzles(): { isValid: boolean; errors: string[] } {
  const errors: string[] = [];
  
  // Check that we have puzzles for each difficulty
  const easyCount = getSongsByDifficulty(Difficulty.EASY).length;
  const mediumCount = getSongsByDifficulty(Difficulty.MEDIUM).length;
  const hardCount = getSongsByDifficulty(Difficulty.HARD).length;
  
  if (easyCount === 0) errors.push('No easy song puzzles found');
  if (mediumCount === 0) errors.push('No medium song puzzles found');
  if (hardCount === 0) errors.push('No hard song puzzles found');
  
  // Check for duplicate IDs
  const ids = songPuzzles.map(p => p.id);
  const uniqueIds = new Set(ids);
  if (ids.length !== uniqueIds.size) {
    errors.push('Duplicate puzzle IDs found in song puzzles');
  }
  
  // Validate each puzzle structure
  songPuzzles.forEach((puzzle, index) => {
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
    
    if (puzzle.category !== Category.SONGS) {
      errors.push(`Puzzle ${puzzle.id} has incorrect category`);
    }
  });
  
  return {
    isValid: errors.length === 0,
    errors
  };
}