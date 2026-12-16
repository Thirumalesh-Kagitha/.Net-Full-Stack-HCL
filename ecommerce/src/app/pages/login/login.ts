import { Component } from '@angular/core';
import { Register } from '../register/register';

@Component({
  imports: [Register],
  selector: 'app-login',
  styleUrl: './login.css',
  templateUrl: './login.html',
})
export class Login {}
