
import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

import { Movie } from '../../models/movie';
import { MovieCardComponent } from '../movie-card/movie-card';

@Component({
  selector: 'app-movies',
  standalone: true,
  imports: [
    CommonModule,
    MovieCardComponent
  ],
  templateUrl: './movies.html',
  styleUrl: './movies.css'
})
export class Movies {

  selectedLanguage = 'All';
  selectedStatus = 'All';

  selectedMovie: Movie | null = null;

  languages: string[] = [
    'All',
    'Telugu',
    'Hindi',
    'English',
    'Tamil'
  ];

  movies: Movie[] = [

    {
      id: 1,
      name: 'Pushpa 2',
      poster: 'https://placehold.co/400x600/7f1d1d/ffffff?text=Pushpa+2',
      language: 'Telugu',
      genre: 'Action',
      description: 'A powerful action drama featuring Pushpa and his journey through the red sandalwood business.',
      releaseDate: new Date('2024-12-05'),
      duration: 200,
      ticketPrice: 250,
      discount: 10,
      rating: 8.8,
      availableSeats: 45,
      status: 'Now Showing',
      showTimings: ['10:00 AM', '2:00 PM', '6:00 PM', '9:30 PM']
    },

    {
      id: 2,
      name: 'RRR',
      poster: 'https://placehold.co/400x600/78350f/ffffff?text=RRR',
      language: 'Telugu',
      genre: 'Action Drama',
      description: 'A fictional story about two revolutionaries who fight against British colonial rule.',
      releaseDate: new Date('2022-03-25'),
      duration: 187,
      ticketPrice: 300,
      discount: 15,
      rating: 8.9,
      availableSeats: 30,
      status: 'Now Showing',
      showTimings: ['11:00 AM', '3:00 PM', '7:00 PM']
    },

    {
      id: 3,
      name: 'Jawan',
      poster: 'https://placehold.co/400x600/1e3a8a/ffffff?text=Jawan',
      language: 'Hindi',
      genre: 'Action Thriller',
      description: 'An action thriller about a man who takes on a mission to correct social injustice.',
      releaseDate: new Date('2023-09-07'),
      duration: 169,
      ticketPrice: 220,
      discount: 20,
      rating: 7.8,
      availableSeats: 0,
      status: 'Housefull',
      showTimings: ['10:30 AM', '2:30 PM', '6:30 PM']
    },

    {
      id: 4,
      name: 'Avatar 3',
      poster: 'https://placehold.co/400x600/075985/ffffff?text=Avatar+3',
      language: 'English',
      genre: 'Science Fiction',
      description: 'An adventure in the world of Pandora with new challenges and discoveries.',
      releaseDate: new Date('2026-12-19'),
      duration: 195,
      ticketPrice: 350,
      discount: 10,
      rating: 8.2,
      availableSeats: 80,
      status: 'Coming Soon',
      showTimings: ['10:00 AM', '2:00 PM', '7:00 PM']
    },

    {
      id: 5,
      name: 'Leo',
      poster: 'https://placehold.co/400x600/374151/ffffff?text=Leo',
      language: 'Tamil',
      genre: 'Action Thriller',
      description: 'A cafe owner with a mysterious past faces people who recognize his identity.',
      releaseDate: new Date('2023-10-19'),
      duration: 164,
      ticketPrice: 200,
      discount: 5,
      rating: 7.2,
      availableSeats: 25,
      status: 'Now Showing',
      showTimings: ['9:00 AM', '1:00 PM', '5:00 PM']
    },

    {
      id: 6,
      name: 'Kalki 2898 AD',
      poster: 'https://placehold.co/400x600/581c87/ffffff?text=Kalki',
      language: 'Telugu',
      genre: 'Science Fiction',
      description: 'A futuristic mythological science fiction story set in a world inspired by ancient legends.',
      releaseDate: new Date('2024-06-27'),
      duration: 181,
      ticketPrice: 280,
      discount: 25,
      rating: 8.6,
      availableSeats: 0,
      status: 'Housefull',
      showTimings: ['10:00 AM', '3:00 PM', '8:00 PM']
    },

    {
      id: 7,
      name: 'Dangal',
      poster: 'https://placehold.co/400x600/166534/ffffff?text=Dangal',
      language: 'Hindi',
      genre: 'Sports Drama',
      description: 'A former wrestler trains his daughters to become successful international wrestlers.',
      releaseDate: new Date('2016-12-23'),
      duration: 161,
      ticketPrice: 180,
      discount: 10,
      rating: 8.4,
      availableSeats: 50,
      status: 'Now Showing',
      showTimings: ['11:00 AM', '4:00 PM', '8:00 PM']
    },

    {
      id: 8,
      name: 'The Batman',
      poster: 'https://placehold.co/400x600/111827/ffffff?text=The+Batman',
      language: 'English',
      genre: 'Crime Thriller',
      description: 'Batman investigates corruption and a mysterious criminal threatening Gotham City.',
      releaseDate: new Date('2022-03-04'),
      duration: 176,
      ticketPrice: 260,
      discount: 15,
      rating: 4.5,
      availableSeats: 60,
      status: 'Now Showing',
      showTimings: ['10:30 AM', '2:30 PM', '6:30 PM']
    }

  ];

  get filteredMovies(): Movie[] {

    return this.movies.filter(movie => {

      const languageMatch =
        this.selectedLanguage === 'All' ||
        movie.language === this.selectedLanguage;

      const statusMatch =
        this.selectedStatus === 'All' ||
        movie.status === this.selectedStatus;

      return languageMatch && statusMatch;

    });

  }

  bookTicket(movieId: number): void {

    const movie = this.movies.find(m => m.id === movieId);

    if (movie && movie.status === 'Now Showing' &&
        movie.availableSeats > 0) {

      movie.availableSeats--;

      if (movie.availableSeats === 0) {
        movie.status = 'Housefull';
      }

      alert('Ticket booked successfully!');
    }

  }

  selectMovie(movie: Movie): void {
    this.selectedMovie = movie;
  }

}
