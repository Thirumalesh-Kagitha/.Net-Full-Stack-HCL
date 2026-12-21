import { CommonModule } from '@angular/common';
import { Component, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { ParentComponent } from './parent-component/parent-component';
import { FormsChild } from './forms-child/forms-child';
import { FormDetails } from './form-details/form-details';
import { StudentRegisterForm } from './student-register-form/student-register-form';
import { ReactiveLoginForm } from './reactive-login-form/reactive-login-form';

@Component({
  selector: 'app-root',
  imports: [ReactiveLoginForm],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {

  inputValue="enter values";
  protected readonly title = signal('frontend-app');
}
