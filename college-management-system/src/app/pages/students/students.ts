import { Component } from '@angular/core';
import { students } from '../../model/students-model';
import { StudentType } from '../../types/student-types';

@Component({
  selector: 'app-students',
  imports: [],
  templateUrl: './students.html',
  styleUrl: './students.css',
})
export class Students {
  allStudents:StudentType[] = students;
}
