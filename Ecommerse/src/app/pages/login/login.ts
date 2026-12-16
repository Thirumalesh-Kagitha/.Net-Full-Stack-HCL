import { Component } from '@angular/core';
// import { Register } from '../register/register';
import { FormsModule } from '@angular/forms';

@Component({
  imports: [FormsModule],
  selector: 'app-login',
  styleUrl: './login.css',
  templateUrl: './login.html',
})
export class Login {

  userDetails={
    username: "",
    password: "",
    role: ""
  }

  handleSubmit(){
    alert("login successful");
    console.log(this.userDetails);
    localStorage.setItem("token", "wburfuwrbwuf");
    localStorage.setItem("role", this.userDetails.role);

  }
}
