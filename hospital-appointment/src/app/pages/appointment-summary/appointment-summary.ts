import { Component, Input } from '@angular/core';
import { AppointmentType } from '../../types/appointment-type';

@Component({
  selector: 'app-appointment-summary',
  standalone: true,
  templateUrl: './appointment-summary.html'
})
export class AppointmentSummary {
  @Input() appointments: AppointmentType[] = [];

  get totalAppointments(): number { return this.appointments.length; }
  get confirmedAppointments(): number { return this.appointments.filter(item => item.status === 'Confirmed').length; }
  get cancelledAppointments(): number { return this.appointments.filter(item => item.status === 'Cancelled').length; }
}