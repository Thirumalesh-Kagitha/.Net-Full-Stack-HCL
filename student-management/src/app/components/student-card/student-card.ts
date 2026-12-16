import { Component, Input } from '@angular/core';
import { RouterLink } from '@angular/router';
import { StudentType } from '../../types/studentType';


@Component({
  selector: 'app-student-card',
  standalone: true,
  imports: [RouterLink],
templateUrl: './student-card.html',
  styleUrl: './student-card.css'
})
export class StudentCard {

  @Input() student!: StudentType;

}
