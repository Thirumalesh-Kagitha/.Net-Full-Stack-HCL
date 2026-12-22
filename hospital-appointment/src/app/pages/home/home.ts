import { Component } from '@angular/core';
import { Router } from '@angular/router';

@Component({
  selector: 'app-home',
  standalone: true,
  templateUrl: './home.html',
  styleUrl: './home.css'
})
export class Home {
  hospitalName = 'CarePoint Hospital';
  description = 'Compassionate care, experienced specialists, and modern facilities—all working together to support your health.';
  hospitalImageUrl = 'https://images.unsplash.com/photo-1586773860418-d37222d8fce3?auto=format&fit=crop&w=1400&q=85';

  constructor(private router: Router) {}

  bookAppointment(): void {
    this.router.navigate(['/appointments']);
  }
}