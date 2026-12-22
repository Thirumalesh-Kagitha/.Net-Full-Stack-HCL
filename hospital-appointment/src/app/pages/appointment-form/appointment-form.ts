import { Component, ElementRef, EventEmitter, Output, ViewChild } from '@angular/core';
import { FormsModule, NgForm } from '@angular/forms';
import { departments, doctorsByDepartment } from '../../model/appointment-data';
import { NewAppointmentType } from '../../types/appointment-type';
import { NotPastDateDirective } from './not-past-date.directive';

@Component({
  selector: 'app-appointment-form',
  standalone: true,
  imports: [FormsModule, NotPastDateDirective],
  templateUrl: './appointment-form.html',
  styleUrl: './appointment-form.css'
})
export class AppointmentForm {
  @Output() appointmentBooked = new EventEmitter<NewAppointmentType>();
  @ViewChild('appointmentNgForm') appointmentNgForm?: NgForm;
  @ViewChild('patientNameInput') patientNameInput?: ElementRef<HTMLInputElement>;

  departments = departments;
  doctorsByDepartment = doctorsByDepartment;
  doctors: string[] = [];
  minDate = this.getTodayDate();

  model: NewAppointmentType = this.emptyModel();

  onDepartmentChange(): void {
    this.doctors = this.doctorsByDepartment[this.model.department] ?? [];
    this.model.doctorName = '';
  }

  submitAppointment(form: NgForm): void {
    if (form.invalid) return;
    this.appointmentBooked.emit({ ...this.model });
    this.resetAppointmentForm();
  }

  resetAppointmentForm(): void {
    this.model = this.emptyModel();
    this.doctors = [];
    this.appointmentNgForm?.resetForm(this.model);
  }

  focusPatientName(): void {
    this.patientNameInput?.nativeElement.focus();
  }

  private emptyModel(): NewAppointmentType {
    return {
      patientName: '', email: '', phone: '', age: 1, gender: '',
      department: '', doctorName: '', appointmentDate: '',
      appointmentTime: '', reason: ''
    };
  }

  private getTodayDate(): string {
    const today = new Date();
    return `${today.getFullYear()}-${String(today.getMonth() + 1).padStart(2, '0')}-${String(today.getDate()).padStart(2, '0')}`;
  }
}