import { Component, EventEmitter, Output } from '@angular/core';
import { NgModel } from '@angular/forms';

@Component({
  selector: 'app-forms-child',
  imports: [],
  templateUrl: './forms-child.html',
  styleUrl: './forms-child.css',
})
export class FormsChild {
  firstName:string="";
  lastName:string="";

  @Output() sendForm=new EventEmitter<any>();

  handleSubmit(){
    this.sendForm.emit({fName:this.firstName,lName:this.lastName})
  }

}
