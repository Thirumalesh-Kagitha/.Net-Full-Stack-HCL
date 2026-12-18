import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { StudentType } from '../../types/student-types';
import { students } from '../../model/students-model';

@Component({
  selector: 'app-student-list',
  imports: [CommonModule],
  templateUrl: './student-list.html',
  styleUrl: './student-list.css',
})
export class StudentList {
  allStudents:StudentType[] = students
}
