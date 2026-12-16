import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { Students } from './pages/students/students';

@Component({
  selector: 'app-root',
  imports: [Students],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected readonly title = signal('college-management-system');
}
