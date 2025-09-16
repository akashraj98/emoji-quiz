import { Category, Difficulty, Puzzle } from '../types';

/**
 * Movie puzzles organized by difficulty level
 * Each puzzle contains emojis that represent a popular movie title
 */

// Easy difficulty movies - well-known, straightforward emoji representations
const easyMovies: Omit<Puzzle, 'category' | 'difficulty'>[] = [
  {
    id: 'movie_easy_1',
    emojis: ['🦁', '👑'],
    answer: 'The Lion King',
    hints: ['Disney animated movie', 'African savanna setting', 'Simba is the main character']
  },
  {
    id: 'movie_easy_2',
    emojis: ['🐠', '🔍'],
    answer: 'Finding Nemo',
    hints: ['Pixar animated movie', 'Ocean adventure', 'Father searching for his son']
  },
  {
    id: 'movie_easy_3',
    emojis: ['❄️', '👸'],
    answer: 'Frozen',
    hints: ['Disney princess movie', 'Ice powers', 'Let it go']
  },
  {
    id: 'movie_easy_4',
    emojis: ['🕷️', '👨'],
    answer: 'Spider-Man',
    hints: ['Marvel superhero', 'Web slinger', 'Peter Parker']
  },
  {
    id: 'movie_easy_5',
    emojis: ['🦇', '👨'],
    answer: 'Batman',
    hints: ['DC superhero', 'Gotham City', 'Dark Knight']
  },
  {
    id: 'movie_easy_6',
    emojis: ['🚗', '⚡'],
    answer: 'Cars',
    hints: ['Pixar animated movie', 'Racing cars', 'Lightning McQueen']
  },
  {
    id: 'movie_easy_7',
    emojis: ['🐘', '🎪'],
    answer: 'Dumbo',
    hints: ['Disney movie', 'Flying elephant', 'Circus setting']
  },
  {
    id: 'movie_easy_8',
    emojis: ['🏠', '🎈'],
    answer: 'Up',
    hints: ['Pixar movie', 'House flies with balloons', 'Old man and boy scout']
  },
  {
    id: 'movie_easy_9',
    emojis: ['🐻', '🍯'],
    answer: 'Winnie the Pooh',
    hints: ['Disney character', 'Hundred Acre Wood', 'Loves honey']
  },
  {
    id: 'movie_easy_10',
    emojis: ['🧸', '📖'],
    answer: 'Toy Story',
    hints: ['Pixar movie', 'Toys come to life', 'Woody and Buzz']
  }
];

// Medium difficulty movies - require more thought or cultural knowledge
const mediumMovies: Omit<Puzzle, 'category' | 'difficulty'>[] = [
  {
    id: 'movie_medium_1',
    emojis: ['🌊', '🚢', '💎'],
    answer: 'Titanic',
    hints: ['Historical disaster movie', 'Leonardo DiCaprio', 'Unsinkable ship']
  },
  {
    id: 'movie_medium_2',
    emojis: ['🍫', '🏭'],
    answer: 'Charlie and the Chocolate Factory',
    hints: ['Roald Dahl story', 'Golden tickets', 'Willy Wonka']
  },
  {
    id: 'movie_medium_3',
    emojis: ['🌪️', '🏠', '🌈'],
    answer: 'The Wizard of Oz',
    hints: ['Dorothy and Toto', 'Yellow brick road', 'There\'s no place like home']
  },
  {
    id: 'movie_medium_4',
    emojis: ['🦈', '🏖️'],
    answer: 'Jaws',
    hints: ['Steven Spielberg thriller', 'Beach town terror', 'Great white shark']
  },
  {
    id: 'movie_medium_5',
    emojis: ['👻', '🏠'],
    answer: 'Ghostbusters',
    hints: ['Who you gonna call?', 'Paranormal exterminators', 'Stay Puft Marshmallow Man']
  },
  {
    id: 'movie_medium_6',
    emojis: ['🤖', '🚗'],
    answer: 'Transformers',
    hints: ['Robots in disguise', 'Autobots vs Decepticons', 'More than meets the eye']
  },
  {
    id: 'movie_medium_7',
    emojis: ['🐒', '🏝️'],
    answer: 'King Kong',
    hints: ['Giant ape', 'Empire State Building', 'Beauty and the beast']
  },
  {
    id: 'movie_medium_8',
    emojis: ['🎭', '🌃'],
    answer: 'The Dark Knight',
    hints: ['Batman sequel', 'Heath Ledger as Joker', 'Why so serious?']
  },
  {
    id: 'movie_medium_9',
    emojis: ['🚀', '👽'],
    answer: 'E.T.',
    hints: ['Steven Spielberg', 'Phone home', 'Alien friendship']
  },
  {
    id: 'movie_medium_10',
    emojis: ['💍', '🏔️'],
    answer: 'Lord of the Rings',
    hints: ['Fantasy epic', 'One ring to rule them all', 'Frodo and Sam']
  }
];

// Hard difficulty movies - abstract representations or less obvious connections
const hardMovies: Omit<Puzzle, 'category' | 'difficulty'>[] = [
  {
    id: 'movie_hard_1',
    emojis: ['🔴', '💊'],
    answer: 'The Matrix',
    hints: ['Red pill or blue pill', 'Neo and Morpheus', 'Reality is an illusion']
  },
  {
    id: 'movie_hard_2',
    emojis: ['🧠', '🐑'],
    answer: 'Silence of the Lambs',
    hints: ['Hannibal Lecter', 'FBI trainee', 'Psychological thriller']
  },
  {
    id: 'movie_hard_3',
    emojis: ['⏰', '🔄'],
    answer: 'Groundhog Day',
    hints: ['Bill Murray', 'Repeating the same day', 'February 2nd']
  },
  {
    id: 'movie_hard_4',
    emojis: ['🎯', '💰'],
    answer: 'Pulp Fiction',
    hints: ['Quentin Tarantino', 'Non-linear narrative', 'Royale with cheese']
  },
  {
    id: 'movie_hard_5',
    emojis: ['🌀', '💭'],
    answer: 'Inception',
    hints: ['Dreams within dreams', 'Leonardo DiCaprio', 'Spinning top']
  },
  {
    id: 'movie_hard_6',
    emojis: ['🔥', '👨‍🚒'],
    answer: 'Fahrenheit 451',
    hints: ['Ray Bradbury adaptation', 'Book burning society', 'Temperature books burn']
  },
  {
    id: 'movie_hard_7',
    emojis: ['🎪', '🐘'],
    answer: 'The Greatest Showman',
    hints: ['P.T. Barnum', 'Musical about circus', 'Hugh Jackman']
  },
  {
    id: 'movie_hard_8',
    emojis: ['🌙', '☀️'],
    answer: 'Eternal Sunshine of the Spotless Mind',
    hints: ['Memory erasure', 'Jim Carrey and Kate Winslet', 'Romantic sci-fi']
  },
  {
    id: 'movie_hard_9',
    emojis: ['🎲', '🃏'],
    answer: 'Casino Royale',
    hints: ['James Bond', 'Daniel Craig debut', 'Poker game']
  },
  {
    id: 'movie_hard_10',
    emojis: ['🔍', '🏠'],
    answer: 'Rear Window',
    hints: ['Alfred Hitchcock', 'Jimmy Stewart', 'Voyeuristic thriller']
  }
];

/**
 * Complete movie puzzles with category and difficulty assigned
 */
export const moviePuzzles: Puzzle[] = [
  ...easyMovies.map(puzzle => ({
    ...puzzle,
    category: Category.MOVIES,
    difficulty: Difficulty.EASY
  })),
  ...mediumMovies.map(puzzle => ({
    ...puzzle,
    category: Category.MOVIES,
    difficulty: Difficulty.MEDIUM
  })),
  ...hardMovies.map(puzzle => ({
    ...puzzle,
    category: Category.MOVIES,
    difficulty: Difficulty.HARD
  }))
];

/**
 * Get movie puzzles by difficulty level
 */
export function getMoviesByDifficulty(difficulty: Difficulty): Puzzle[] {
  return moviePuzzles.filter(puzzle => puzzle.difficulty === difficulty);
}

/**
 * Get a random movie puzzle by difficulty
 */
export function getRandomMoviePuzzle(difficulty: Difficulty): Puzzle | null {
  const puzzles = getMoviesByDifficulty(difficulty);
  if (puzzles.length === 0) return null;
  
  const randomIndex = Math.floor(Math.random() * puzzles.length);
  return puzzles[randomIndex];
}

/**
 * Validate movie puzzle data integrity
 */
export function validateMoviePuzzles(): { isValid: boolean; errors: string[] } {
  const errors: string[] = [];
  
  // Check that we have puzzles for each difficulty
  const easyCount = getMoviesByDifficulty(Difficulty.EASY).length;
  const mediumCount = getMoviesByDifficulty(Difficulty.MEDIUM).length;
  const hardCount = getMoviesByDifficulty(Difficulty.HARD).length;
  
  if (easyCount === 0) errors.push('No easy movie puzzles found');
  if (mediumCount === 0) errors.push('No medium movie puzzles found');
  if (hardCount === 0) errors.push('No hard movie puzzles found');
  
  // Check for duplicate IDs
  const ids = moviePuzzles.map(p => p.id);
  const uniqueIds = new Set(ids);
  if (ids.length !== uniqueIds.size) {
    errors.push('Duplicate puzzle IDs found in movie puzzles');
  }
  
  // Validate each puzzle structure
  moviePuzzles.forEach((puzzle, index) => {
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
    
    if (puzzle.category !== Category.MOVIES) {
      errors.push(`Puzzle ${puzzle.id} has incorrect category`);
    }
  });
  
  return {
    isValid: errors.length === 0,
    errors
  };
}