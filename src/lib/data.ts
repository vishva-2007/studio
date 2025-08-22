import type { Movie } from './types';

export const movies: Movie[] = [
  {
    id: '1',
    title: 'Galaxy Runners',
    description: 'In a distant future, a group of rebels pilots the fastest ship in the galaxy, evading an evil empire and delivering hope to the outer rims.',
    posterUrl: 'https://placehold.co/500x750/9b2c2c/ffffff.png',
    rating: 8.5,
    genres: ['Sci-Fi', 'Adventure', 'Action'],
    duration: 142,
    showtimes: [
      { time: '14:00', auditorium: 1 },
      { time: '17:30', auditorium: 1 },
      { time: '21:00', auditorium: 2 },
    ],
  },
  {
    id: '2',
    title: 'The Last Enchantment',
    description: 'A young sorceress must uncover the secrets of her lineage to save her kingdom from a shadow that consumes magic itself.',
    posterUrl: 'https://placehold.co/500x750/2e0854/ffffff.png',
    rating: 7.9,
    genres: ['Fantasy', 'Magic', 'Drama'],
    duration: 125,
    showtimes: [
      { time: '13:15', auditorium: 3 },
      { time: '16:45', auditorium: 4 },
      { time: '20:15', auditorium: 3 },
    ],
  },
  {
    id: '3',
    title: 'Echoes of the Deep',
    description: 'A team of marine biologists discovers a lost civilization and a terrifying secret at the bottom of the Mariana Trench.',
    posterUrl: 'https://placehold.co/500x750/000033/ffffff.png',
    rating: 8.1,
    genres: ['Thriller', 'Mystery', 'Sci-Fi'],
    duration: 118,
    showtimes: [
      { time: '15:30', auditorium: 5 },
      { time: '18:45', auditorium: 5 },
      { time: '22:00', auditorium: 1 },
    ],
  },
  {
    id: '4',
    title: 'Cobblestone Heart',
    description: 'In 1920s Paris, a painter and a writer find love, but their relationship is tested by the city\'s vibrant and chaotic art scene.',
    posterUrl: 'https://placehold.co/500x750/800020/ffffff.png',
    rating: 7.2,
    genres: ['Romance', 'Drama', 'History'],
    duration: 110,
    showtimes: [
      { time: '12:00', auditorium: 2 },
      { time: '15:00', auditorium: 2 },
      { time: '19:30', auditorium: 4 },
    ],
  },
];
