import { Component, EventEmitter, Input, Output } from '@angular/core';
import { NgClass } from '@angular/common';
import { AppointmentType } from '../../types/appointment-type';

@Component({
  selector: 'app-appointment-card',
  standalone: true,
  imports: [NgClass],
  templateUrl: './appointment-card.html',
  styleUrl: './appointment-card.css'
})
export class AppointmentCard {
  @Input({ required: true }) appointment!: AppointmentType;
  @Output() cancel = new EventEmitter<number>();

  cancelAppointment(): void {
    this.cancel.emit(this.appointment.id);
  }
}