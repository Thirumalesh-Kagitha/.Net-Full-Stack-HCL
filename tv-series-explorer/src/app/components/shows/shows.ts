import { Component, OnInit, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

import { Show } from '../../interfaces/show';
import { ShowCard } from '../show-card/show-card';
import { ShowService } from '../../services/show';

@Component({
  selector: 'app-shows',
  standalone: true,
  imports: [
    CommonModule,
    FormsModule,
    ShowCard
  ],
  templateUrl: './shows.html',
  styleUrl: './shows.css'
})
export class Shows implements OnInit {

  private showService = inject(ShowService);

  shows: Show[] = [];
  filteredShows: Show[] = [];

  loading = false;
  errorMessage = '';

  searchText = '';

  selectedLanguage = '';
  selectedGenre = '';
  selectedStatus = '';

  minRating: number | null = null;

  ngOnInit(): void {
    this.loadShows();
  }

  loadShows(): void {

    this.loading = true;
    this.errorMessage = '';

    this.showService.getAllShows().subscribe({

      next: (data) => {

        this.shows = data;
        this.filteredShows = data;

        this.loading = false;

      },

      error: () => {

        this.errorMessage = 'Unable to load TV shows. Please try again.';
        this.loading = false;

      }

    });

  }

  searchShows(): void {

    const query = this.searchText.trim();

    if (!query) {
      this.loadShows();
      return;
    }

    this.loading = true;
    this.errorMessage = '';

    this.showService.searchShows(query).subscribe({

      next: (data) => {

        this.shows = data.map(item => item.show);
        this.filteredShows = this.shows;

        this.loading = false;

        this.applyFilters();

      },

      error: () => {

        this.errorMessage = 'Search failed. Please try again.';
        this.loading = false;

      }

    });

  }

  applyFilters(): void {

    this.filteredShows = this.shows.filter(show => {

      const languageMatch =
        !this.selectedLanguage ||
        show.language === this.selectedLanguage;

      const genreMatch =
        !this.selectedGenre ||
        show.genres.includes(this.selectedGenre);

      const statusMatch =
        !this.selectedStatus ||
        show.status === this.selectedStatus;

      const ratingMatch =
        this.minRating === null ||
        (show.rating?.average != null &&
          show.rating.average >= this.minRating);

      return languageMatch &&
        genreMatch &&
        statusMatch &&
        ratingMatch;

    });

  }

  get languages(): string[] {

    return [...new Set(
      this.shows
        .map(show => show.language)
        .filter((language): language is string => !!language)
    )];

  }

  get genres(): string[] {

    return [...new Set(
      this.shows.flatMap(show => show.genres)
    )];

  }

  get statuses(): string[] {

    return [...new Set(
      this.shows
        .map(show => show.status)
        .filter((status): status is string => !!status)
    )];

  }

  resetFilters(): void {

    this.searchText = '';
    this.selectedLanguage = '';
    this.selectedGenre = '';
    this.selectedStatus = '';
    this.minRating = null;

    this.loadShows();

  }

}
