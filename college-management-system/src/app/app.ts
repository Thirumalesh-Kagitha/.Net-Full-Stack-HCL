import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { Students } from './pages/students/students';
import { StudentList } from './pages/student-list/student-list';
import { CourseList } from './pages/course-list/course-list';
import { RecipesPage } from './pages/recipes-page/recipes-page';

@Component({
  selector: 'app-root',
  imports: [Students, StudentList, CourseList,RecipesPage],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected readonly title = signal('college-management-system');
}
