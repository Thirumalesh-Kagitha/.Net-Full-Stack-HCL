import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { CourseType } from '../../types/course-types';
import { courses } from '../../model/course-model';
import { HighLight } from '../../directives/high-light/high-light';

@Component({
  selector: 'app-course-list',
  imports: [CommonModule, HighLight],
  templateUrl: './course-list.html',
  styleUrl: './course-list.css',
})
export class CourseList {
  allCourses:CourseType[]=courses;
}
