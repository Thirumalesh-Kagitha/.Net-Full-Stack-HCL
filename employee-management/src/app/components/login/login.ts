
import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './login.html'
})
export class Login {

  email = '';
  password = '';
  errorMessage = '';

  constructor(private router: Router) {}

  login() {

    let user: any = null;

    if (
      this.email === 'admin@gmail.com' &&
      this.password === 'Admin@123'
    ) {
      user = {
        email: this.email,
        role: 'ADMIN',
        name: 'Admin'
      };
    }

    else if (
      this.email === 'employee@gmail.com' &&
      this.password === 'Employee@123'
    ) {
      user = {
        email: this.email,
        role: 'EMPLOYEE',
        name: 'Rahul Sharma'
      };
    }

    if (user) {

      localStorage.setItem(
        'currentUser',
        JSON.stringify(user)
      );

      if (user.role === 'ADMIN') {
        this.router.navigate(['/admin/dashboard']);
      }
      else {
        this.router.navigate(['/employee/dashboard']);
      }

    }
    else {
      this.errorMessage = 'Invalid email or password!';
    }
  }
}
