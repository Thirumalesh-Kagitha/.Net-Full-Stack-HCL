
import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import {
  EMPLOYEES,
  EMPLOYEE_TASKS
} from '../../data/employee-data';

@Component({
  selector: 'app-employee-dashboard',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './employee-dashboard.html'
})
export class EmployeeDashboard {

  tasks = EMPLOYEE_TASKS;

  get employee() {
    const user = localStorage.getItem('currentUser');

    if (!user) {
      return undefined;
    }

    const loggedInUser = JSON.parse(user);

    return EMPLOYEES.find(
      e => e.email === loggedInUser.email
    );
  }

}
