import { Component } from '@angular/core';
import { students } from '../../model/students-model';
import { StudentType } from '../../types/student-types';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-students',
  imports: [CommonModule],
  templateUrl: './students.html',
  styleUrl: './students.css',
})
export class Students {
  allStudents:StudentType[] = students;
}
