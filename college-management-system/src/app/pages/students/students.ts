import { Component } from '@angular/core';
import { students } from '../../model/students-model';
import { StudentType } from '../../types/student-types';
import { CommonModule } from '@angular/common';
import { ReversePipe } from '../../pipes/reverse/reverse-pipe';

@Component({
  selector: 'app-students',
  imports: [CommonModule , ReversePipe],
  templateUrl: './students.html',
  styleUrl: './students.css',
})
export class Students {
  allStudents:StudentType[] = students;
}
