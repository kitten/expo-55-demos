export interface Book {
  id: string;
  title: string;
  author: string;
  cover: string;
  rating: number;
  pages: number;
  progress?: number;
  genre: string;
  description: string;
}

export const CURRENTLY_READING: Book[] = [
  {
    id: '1',
    title: 'Project Hail Mary',
    author: 'Andy Weir',
    cover: 'https://picsum.photos/seed/hailmary/300/450',
    rating: 4.8,
    pages: 476,
    progress: 0.62,
    genre: 'Science Fiction',
    description: 'A lone astronaut must save the earth from disaster in this incredible new science-based thriller.',
  },
  {
    id: '2',
    title: 'Klara and the Sun',
    author: 'Kazuo Ishiguro',
    cover: 'https://picsum.photos/seed/klara/300/450',
    rating: 4.2,
    pages: 303,
    progress: 0.28,
    genre: 'Literary Fiction',
    description: 'A thrilling book that offers a look at our changing world through the eyes of an unforgettable narrator.',
  },
];

export const RECOMMENDED: Book[] = [
  {
    id: '3',
    title: 'The Midnight Library',
    author: 'Matt Haig',
    cover: 'https://picsum.photos/seed/midnight-lib/300/450',
    rating: 4.5,
    pages: 288,
    genre: 'Fiction',
    description: 'Between life and death there is a library. When Nora finds herself there, she gets to live the lives she could have lived.',
  },
  {
    id: '4',
    title: 'Piranesi',
    author: 'Susanna Clarke',
    cover: 'https://picsum.photos/seed/piranesi/300/450',
    rating: 4.3,
    pages: 272,
    genre: 'Fantasy',
    description: 'Piranesi lives in the House. Perhaps he always has. The Beauty of the House is immeasurable; its Kindness infinite.',
  },
  {
    id: '5',
    title: 'Exhalation',
    author: 'Ted Chiang',
    cover: 'https://picsum.photos/seed/exhalation/300/450',
    rating: 4.6,
    pages: 352,
    genre: 'Science Fiction',
    description: 'Nine stunningly original, provocative, and poignant stories exploring the nature of the universe and what it means to be human.',
  },
  {
    id: '6',
    title: 'Circe',
    author: 'Madeline Miller',
    cover: 'https://picsum.photos/seed/circe/300/450',
    rating: 4.4,
    pages: 393,
    genre: 'Fantasy',
    description: 'In the house of Helios, god of the sun, a daughter is born. Circe is a strange child—not powerful, like her father.',
  },
  {
    id: '7',
    title: 'Educated',
    author: 'Tara Westover',
    cover: 'https://picsum.photos/seed/educated/300/450',
    rating: 4.7,
    pages: 334,
    genre: 'Memoir',
    description: 'A memoir about a young girl who, kept out of school, leaves her survivalist family and goes on to earn a PhD from Cambridge.',
  },
];

export const WANT_TO_READ: Book[] = [
  {
    id: '8',
    title: 'Tomorrow, and Tomorrow, and Tomorrow',
    author: 'Gabrielle Zevin',
    cover: 'https://picsum.photos/seed/tomorrow/300/450',
    rating: 4.3,
    pages: 416,
    genre: 'Fiction',
    description: 'Two friends—often in love, but never lovers—come together as creative partners in the world of video game design.',
  },
  {
    id: '9',
    title: 'Babel',
    author: 'R.F. Kuang',
    cover: 'https://picsum.photos/seed/babel/300/450',
    rating: 4.1,
    pages: 545,
    genre: 'Fantasy',
    description: 'A thematic response to the legacy of empire and the role of translation in the building of colonial power.',
  },
  {
    id: '10',
    title: 'Sea of Tranquility',
    author: 'Emily St. John Mandel',
    cover: 'https://picsum.photos/seed/sea-tranquil/300/450',
    rating: 4.0,
    pages: 255,
    genre: 'Science Fiction',
    description: 'A novel of art, time, love, and plague that takes the reader from Vancouver Island in 1912 to a moon colony five hundred years later.',
  },
];

export const FINISHED: Book[] = [
  {
    id: '11',
    title: 'The Song of Achilles',
    author: 'Madeline Miller',
    cover: 'https://picsum.photos/seed/achilles/300/450',
    rating: 4.6,
    pages: 378,
    progress: 1.0,
    genre: 'Historical Fiction',
    description: 'A tale of gods, kings, immortal fame, and the human heart—a dazzling literary feat.',
  },
  {
    id: '12',
    title: 'Dune',
    author: 'Frank Herbert',
    cover: 'https://picsum.photos/seed/dune/300/450',
    rating: 4.5,
    pages: 688,
    progress: 1.0,
    genre: 'Science Fiction',
    description: 'Set on the desert planet Arrakis, Dune is the story of the boy Paul Atreides, heir to a noble family.',
  },
  {
    id: '13',
    title: 'Anxious People',
    author: 'Fredrik Backman',
    cover: 'https://picsum.photos/seed/anxious/300/450',
    rating: 4.2,
    pages: 341,
    progress: 1.0,
    genre: 'Fiction',
    description: 'A poignant comedy about a crime that never took place, a would-be bank robber who disappears into thin air.',
  },
];

export const GENRES = [
  { id: 'g1', name: 'Science Fiction', icon: 'rounded.RocketLaunch' as const },
  { id: 'g2', name: 'Fantasy', icon: 'rounded.AutoAwesome' as const },
  { id: 'g3', name: 'Literary Fiction', icon: 'rounded.MenuBook' as const },
  { id: 'g4', name: 'Mystery', icon: 'rounded.Search' as const },
  { id: 'g5', name: 'Memoir', icon: 'rounded.Person' as const },
  { id: 'g6', name: 'History', icon: 'rounded.AccountBalance' as const },
  { id: 'g7', name: 'Romance', icon: 'rounded.Favorite' as const },
  { id: 'g8', name: 'Thriller', icon: 'rounded.Bolt' as const },
];

export const POPULAR_THIS_WEEK: Book[] = [
  RECOMMENDED[0],
  RECOMMENDED[2],
  RECOMMENDED[4],
  RECOMMENDED[1],
  RECOMMENDED[3],
];
