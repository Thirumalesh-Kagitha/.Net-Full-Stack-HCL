import { Component, OnInit, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ActivatedRoute, RouterLink } from '@angular/router';

import { Episode } from '../../interfaces/episode';
import { RuntimeFormatPipe } from '../../pipes/runtime-format-pipe';
import { ShortDescriptionPipe } from '../../pipes/short-description-pipe';
import { ShowService } from '../../services/show';



@Component({
  selector: 'app-episodes',
  standalone: true,
  imports: [
    CommonModule,
    FormsModule,
    RouterLink,
    RuntimeFormatPipe,
    ShortDescriptionPipe
  ],
  templateUrl: './episodes.html',
  styleUrl: './episodes.css'
})
export class Episodes implements OnInit {

  private route = inject(ActivatedRoute);
   showService = inject(ShowService);

  episodes: Episode[] = [];

  showId = 0;

  selectedSeason: number | null = null;

  loading = false;
  errorMessage = '';

  ngOnInit(): void {

    this.showId = Number(this.route.snapshot.paramMap.get('id'));

    this.loadEpisodes();

  }

  loadEpisodes(): void {

    this.loading = true;
    this.errorMessage = '';

    this.showService.getEpisodesByShowId(this.showId).subscribe({

      next: (data) => {

        this.episodes = data;
        this.loading = false;

      },

      error: () => {

        this.errorMessage = 'Unable to load episodes.';
        this.loading = false;

      }

    });

  }

  get seasons(): number[] {

    return [...new Set(
      this.episodes.map(episode => episode.season)
    )].sort((a, b) => a - b);

  }

  get filteredEpisodes(): Episode[] {

    if (this.selectedSeason === null) {
      return this.episodes;
    }

    return this.episodes.filter(
      episode => episode.season === this.selectedSeason
    );

  }

}
