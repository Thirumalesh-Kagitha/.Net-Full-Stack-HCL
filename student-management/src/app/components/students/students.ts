import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, RouterLink } from '@angular/router';

import { StudentCard } from '../student-card/student-card';
import { STUDENTS } from '../../models/student-data';
import { StudentType } from '../../types/studentType';

@Component({
  selector: 'app-students',
  standalone: true,
  imports: [StudentCard, RouterLink],
  templateUrl: './students.html',
  styleUrl: './students.css'
})
export class Students implements OnInit {

  students: StudentType[] = STUDENTS;

  filteredStudents: StudentType[] = STUDENTS;

  constructor(private route: ActivatedRoute) {}

  ngOnInit() {

    this.route.queryParamMap.subscribe(params => {

      const department = params.get('department');

      if (department) {

        this.filteredStudents = this.students.filter(
          student =>
            student.rollNo.substring(2, 5).toUpperCase() ===
            department.toUpperCase()
        );

      } else {

        this.filteredStudents = this.students;

      }

    });

  }

}
