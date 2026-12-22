import { Component, EventEmitter, Input, Output } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { AppointmentType } from '../../types/appointment-type';
import { AppointmentCard } from '../appointment-card/appointment-card';

@Component({
  selector: 'app-appointment-list',
  standalone: true,
  imports: [FormsModule, AppointmentCard],
  templateUrl: './appointment-list.html'
})
export class AppointmentList {
  @Input() appointments: AppointmentType[] = [];
  @Output() cancelAppointment = new EventEmitter<number>();
  searchText = '';
  selectedDepartment = '';

  get filteredAppointments(): AppointmentType[] {
    const search = this.searchText.trim().toLowerCase();
    return this.appointments.filter(appointment =>
      appointment.patientName.toLowerCase().includes(search) &&
      (!this.selectedDepartment || appointment.department === this.selectedDepartment)
    );
  }

  get departments(): string[] {
    return [...new Set(this.appointments.map(item => item.department))];
  }

  onCancel(appointmentId: number): void {
    this.cancelAppointment.emit(appointmentId);
  }
}