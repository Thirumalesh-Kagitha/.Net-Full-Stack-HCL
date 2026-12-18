
import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { EMPLOYEES } from '../../data/employee-data';

@Component({
  selector: 'app-admin-dashboard',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './admin-dashboard.html'
})
export class AdminDashboard {

  employees = EMPLOYEES;

}
