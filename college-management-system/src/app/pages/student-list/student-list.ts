import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { StudentType } from '../../types/student-types';
import { students } from '../../model/students-model';
import { concat } from 'rxjs';
import { ConcatPipe } from '../../pipes/concat/concat-pipe';
import { HidenoPipe } from '../../pipes/hide-phone-no/hideno-pipe';
import { HideEmailPipe } from '../../pipes/hide-email/hide-email-pipe';

@Component({
  selector: 'app-student-list',
  imports: [CommonModule,ConcatPipe , HidenoPipe ,HideEmailPipe],
  templateUrl: './student-list.html',
  styleUrl: './student-list.css',
})
export class StudentList {
  allStudents:StudentType[] = students
}
