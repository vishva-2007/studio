export interface Movie {
  id: string;
  title: string;
  description: string;
  posterUrl: string;
  rating: number;
  genres: string[];
  duration: number; // in minutes
  showtimes: Showtime[];
}

export interface Showtime {
  time: string;
  auditorium: number;
}

export interface Seat {
  id: string; // e.g., 'A1', 'C5'
  status: 'available' | 'booked' | 'selected';
}

export interface Booking {
  id: string;
  movieId: string;
  movieTitle: string;
  showtime: string;
  seats: string[];
  totalPrice: number;
  bookingTime: string; // ISO string
}
