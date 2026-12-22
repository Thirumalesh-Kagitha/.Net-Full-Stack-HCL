import { Component, ViewChild } from '@angular/core';
import { AppointmentForm } from '../appointment-form/appointment-form';
import { AppointmentList } from '../appointment-list/appointment-list';
import { AppointmentSummary } from '../appointment-summary/appointment-summary';
import { AppointmentType, NewAppointmentType } from '../../types/appointment-type';

@Component({
  selector: 'app-appointments',
  standalone: true,
  imports: [AppointmentForm, AppointmentList, AppointmentSummary],
  templateUrl: './appointments.html'
})
export class Appointments {
  @ViewChild(AppointmentForm) appointmentForm?: AppointmentForm;
  appointments: AppointmentType[] = [];
  private nextId = 1001;

  addAppointment(data: NewAppointmentType): void {
    const appointment: AppointmentType = { ...data, id: this.nextId++, status: 'Confirmed' };
    this.appointments = [appointment, ...this.appointments];
  }

  cancelAppointment(id: number): void {
    this.appointments = this.appointments.map(item =>
      item.id === id ? { ...item, status: 'Cancelled' } : item
    );
  }

  clearAppointmentForm(): void { this.appointmentForm?.resetAppointmentForm(); }
  focusPatientName(): void { this.appointmentForm?.focusPatientName(); }
}