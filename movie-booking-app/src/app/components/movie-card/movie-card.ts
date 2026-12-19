
import { Component, Input, Output, EventEmitter } from '@angular/core';
import { CommonModule } from '@angular/common';

import { Movie } from '../../models/movie';
import { MovieHighlight } from '../../directives/movie-highlight';
import { TrendingMovie } from '../../directives/trending-movie';
import { DiscountedPricePipe } from '../../pipes/discounted-price-pipe';
import { FormsModule } from '@angular/forms';
@Component({
  selector: 'app-movie-card',
  standalone: true,
 imports: [
  CommonModule,
  FormsModule,
  MovieHighlight,
  TrendingMovie,
  DiscountedPricePipe
],
  templateUrl: './movie-card.html',
  styleUrl: './movie-card.css'
})
export class MovieCardComponent {

  @Input() movie!: Movie;

  @Output() bookTicket = new EventEmitter<number>();

  @Output() selectMovie = new EventEmitter<Movie>();

  selectedTiming = '';

  ngOnInit(): void {
    this.selectedTiming = this.movie.showTimings[0] || '';
  }

  bookNow(): void {
    this.bookTicket.emit(this.movie.id);
  }

  viewDetails(): void {
    this.selectMovie.emit(this.movie);
  }
}
