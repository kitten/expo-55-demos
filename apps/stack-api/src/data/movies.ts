export const TMDB_IMAGE_BASE = 'https://image.tmdb.org/t/p/w500';

export interface Movie {
  id: string;
  title: string;
  year: number;
  posterPath: string;
  overview: string;
  rating: number;
  genres: string[];
  runtime: number;
}

export const MOVIES: Movie[] = [
  {
    id: '155',
    title: 'The Dark Knight',
    year: 2008,
    posterPath: '/qJ2tW6WMUDux911r6m7haRef0WH.jpg',
    overview:
      'When the menace known as the Joker wreaks havoc and chaos on the people of Gotham, Batman must accept one of the greatest psychological and physical tests of his ability to fight injustice.',
    rating: 9.0,
    genres: ['Action', 'Crime', 'Drama'],
    runtime: 152,
  },
  {
    id: '27205',
    title: 'Inception',
    year: 2010,
    posterPath: '/9gk7adHYeDvHkCSEqAvQNLV5Uge.jpg',
    overview:
      'A thief who steals corporate secrets through the use of dream-sharing technology is given the inverse task of planting an idea into the mind of a C.E.O.',
    rating: 8.8,
    genres: ['Action', 'Science Fiction', 'Adventure'],
    runtime: 148,
  },
  {
    id: '157336',
    title: 'Interstellar',
    year: 2014,
    posterPath: '/gEU2QniE6E77NI6lCU6MxlNBvIx.jpg',
    overview:
      "A team of explorers travel through a wormhole in space in an attempt to ensure humanity's survival.",
    rating: 8.6,
    genres: ['Adventure', 'Drama', 'Science Fiction'],
    runtime: 169,
  },
  {
    id: '278',
    title: 'The Shawshank Redemption',
    year: 1994,
    posterPath: '/q6y0Go1tsGEsmtFryDOJo3dEmqu.jpg',
    overview:
      'Framed in the 1940s for the double murder of his wife and her lover, upstanding banker Andy Dufresne begins a new life at the Shawshank prison, where he puts his accounting skills to work for an amoral warden.',
    rating: 9.3,
    genres: ['Drama', 'Crime'],
    runtime: 142,
  },
  {
    id: '680',
    title: 'Pulp Fiction',
    year: 1994,
    posterPath: '/d5iIlFn5s0ImszYzBPb8JPIfbXD.jpg',
    overview:
      "A burger-loving hit man, his philosophical partner, a drug-addled gangster's moll and a washed-up boxer converge in this sprawling, comedic crime caper.",
    rating: 8.9,
    genres: ['Thriller', 'Crime'],
    runtime: 154,
  },
  {
    id: '550',
    title: 'Fight Club',
    year: 1999,
    posterPath: '/pB8BM7pdSp6B6Ih7QZ4DrQ3PmJK.jpg',
    overview:
      'A ticking-time-bomb insomniac and a slippery soap salesman channel primal male aggression into a shocking new form of therapy.',
    rating: 8.8,
    genres: ['Drama', 'Thriller', 'Crime'],
    runtime: 139,
  },
  {
    id: '603',
    title: 'The Matrix',
    year: 1999,
    posterPath: '/f89U3ADr1oiB1s9GkdPOEpXUk5H.jpg',
    overview:
      'Set in the 22nd century, The Matrix tells the story of a computer hacker who joins a group of underground insurgents fighting the vast and powerful computers who now rule the earth.',
    rating: 8.7,
    genres: ['Action', 'Science Fiction'],
    runtime: 136,
  },
  {
    id: '496243',
    title: 'Parasite',
    year: 2019,
    posterPath: '/7IiTTgloJzvGI1TAYymCfbfl3vT.jpg',
    overview:
      "All unemployed, Ki-taek's family takes a peculiar interest in the wealthy and glamorous Park family and starts to parasitize them.",
    rating: 8.5,
    genres: ['Comedy', 'Thriller', 'Drama'],
    runtime: 132,
  },
  {
    id: '872585',
    title: 'Oppenheimer',
    year: 2023,
    posterPath: '/8Gxv8gSFCU0XGDykEGv7zR1n2ua.jpg',
    overview:
      "The story of J. Robert Oppenheimer's role in the development of the atomic bomb during World War II.",
    rating: 8.2,
    genres: ['Drama', 'History', 'Thriller'],
    runtime: 181,
  },
  {
    id: '634649',
    title: 'Spider-Man: No Way Home',
    year: 2021,
    posterPath: '/1g0dhYtq4irTY1GPXvft6k4YLjm.jpg',
    overview:
      'Peter Parker is unmasked and no longer able to separate his normal life from the high-stakes of being a super hero. When he asks for help from Doctor Strange, the stakes become even more dangerous.',
    rating: 7.9,
    genres: ['Action', 'Adventure', 'Science Fiction'],
    runtime: 148,
  },
  {
    id: '545611',
    title: 'Everything Everywhere All at Once',
    year: 2022,
    posterPath: '/w3LxiVYdWWRvEVdn5RYq6jIqkb1.jpg',
    overview:
      'An aging Chinese immigrant is swept up in an insane adventure, where she alone can save the world by exploring other universes connecting with the lives she could have led.',
    rating: 7.8,
    genres: ['Action', 'Adventure', 'Science Fiction'],
    runtime: 139,
  },
  {
    id: '299534',
    title: 'Avengers: Endgame',
    year: 2019,
    posterPath: '/or06FN3Dka5tukK1e9sl16pB3iy.jpg',
    overview:
      "After the devastating events of Avengers: Infinity War, the universe is in ruins. With the help of remaining allies, the Avengers assemble once more in order to reverse Thanos' actions and restore balance.",
    rating: 8.4,
    genres: ['Adventure', 'Science Fiction', 'Action'],
    runtime: 181,
  },
  {
    id: '98',
    title: 'Gladiator',
    year: 2000,
    posterPath: '/ty8TGRuvJLPUmAR1H1nRIsgwvim.jpg',
    overview:
      'In the year 180, the death of emperor Marcus Aurelius throws the Roman Empire into chaos. Maximus is one of the Roman army\'s most capable generals.',
    rating: 8.5,
    genres: ['Action', 'Drama', 'Adventure'],
    runtime: 155,
  },
  {
    id: '120',
    title: 'The Lord of the Rings: The Fellowship of the Ring',
    year: 2001,
    posterPath: '/6oom5QYQ2yQTMJIbnvbkBL9cHo6.jpg',
    overview:
      'Young hobbit Frodo Baggins, after inheriting a mysterious ring from his uncle Bilbo, must leave his home in order to keep it from falling into the hands of its evil creator.',
    rating: 8.8,
    genres: ['Adventure', 'Fantasy', 'Action'],
    runtime: 178,
  },
  {
    id: '129',
    title: 'Spirited Away',
    year: 2001,
    posterPath: '/39wmItIWsg5sZMyRUHLkWBcuVCM.jpg',
    overview:
      'A young girl, Chihiro, becomes trapped in a strange new world of spirits. When her parents undergo a mysterious transformation, she must call upon the courage she never knew she had.',
    rating: 8.5,
    genres: ['Animation', 'Family', 'Fantasy'],
    runtime: 125,
  },
  {
    id: '10681',
    title: 'WALL·E',
    year: 2008,
    posterPath: '/hbhFnRzzg6ZDmm8YAmxBnQpQIPh.jpg',
    overview:
      'WALL·E is the last robot left on an Earth that has been covered in garbage and all humans have left. He falls in love with another robot named EVE who comes to Earth on a mission.',
    rating: 8.4,
    genres: ['Animation', 'Family', 'Science Fiction'],
    runtime: 98,
  },
  {
    id: '37799',
    title: 'The Social Network',
    year: 2010,
    posterPath: '/n0ybibhJtQ5icDqTp8eRytcIHJx.jpg',
    overview:
      'On a fall night in 2003, Harvard undergrad and computer programming genius Mark Zuckerberg sits down at his computer and hacks into the Harvard student network, creating a social network that changes the world.',
    rating: 7.7,
    genres: ['Drama'],
    runtime: 120,
  },
];
