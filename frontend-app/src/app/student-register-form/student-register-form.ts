import { Component } from '@angular/core';
import { FormsModule, NgForm } from '@angular/forms';

@Component({
  selector: 'app-student-register-form',
  imports: [FormsModule],
  templateUrl: './student-register-form.html',
  styleUrl: './student-register-form.css',
})
export class StudentRegisterForm {
  handleRegister(form: NgForm){
    if(form.valid){
      console.log(form.value);

    }
  }
}
