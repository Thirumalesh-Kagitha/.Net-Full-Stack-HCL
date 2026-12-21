import { Component, OnInit, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute, RouterLink } from '@angular/router';

import { Show } from '../../interfaces/show';
import { RatingStatusPipe } from '../../pipes/rating-status-pipe';
import { RuntimeFormatPipe } from '../../pipes/runtime-format-pipe';
import { GenreFormatPipe } from '../../pipes/genre-format-pipe';
import { ShowStatusPipe } from '../../pipes/show-status-pipe';
import { ShortDescriptionPipe } from '../../pipes/short-description-pipe';
import { ShowService } from '../../services/show';



@Component({
  selector: 'app-show-details',
  standalone: true,
  imports: [
    CommonModule,
    RouterLink,
    RatingStatusPipe,
    RuntimeFormatPipe,
    GenreFormatPipe,
    ShowStatusPipe
],
  templateUrl: './show-details.html',
  styleUrl: './show-details.css'
})
export class ShowDetails implements OnInit {

  private route = inject(ActivatedRoute);
  private showService = inject(ShowService);

  show: Show | null = null;

  showId = 0;

  loading = false;
  errorMessage = '';

  ngOnInit(): void {

    this.showId = Number(this.route.snapshot.paramMap.get('id'));

    this.loadShowDetails();

  }

  loadShowDetails(): void {

    this.loading = true;
    this.errorMessage = '';

    this.showService.getShowById(this.showId).subscribe({

      next: (data) => {

        this.show = data;
        this.loading = false;

      },

      error: () => {

        this.errorMessage = 'Unable to load show details.';
        this.loading = false;

      }

    });

  }

}
