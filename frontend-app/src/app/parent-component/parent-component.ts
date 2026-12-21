import { Component } from '@angular/core';
import { ChildComponent } from '../child-component/child-component';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-parent-component',
  imports: [ChildComponent,FormsModule],
  templateUrl: './parent-component.html',
  styleUrl: './parent-component.css',
})
export class ParentComponent {
  data:string="";
  studentDetails={
    name:"sai",
    phoneNo:9837969837,
    email:"sai@gmail.com"
  }
  skills=["java","python","javaScript","TypeScript","Angular"];
  receivedata( data:string){
    this.data=data
  }
}
