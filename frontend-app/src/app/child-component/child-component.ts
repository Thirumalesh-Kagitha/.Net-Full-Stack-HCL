import { JsonPipe } from '@angular/common';
import { Component, EventEmitter, Input, Output } from '@angular/core';

@Component({
  selector: 'app-child-component',
  imports: [JsonPipe],
  templateUrl: './child-component.html',
  styleUrl: './child-component.css',
})
export class ChildComponent {
  @Input('student') parentComponentData={}
  @Input('skill') skills:string[]=[]

  @Output() booking=new EventEmitter<string>();
  bookTicket(){
    this.booking.emit("Ticket Booked Successfully")
  }
}
