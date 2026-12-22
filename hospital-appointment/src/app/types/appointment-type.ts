export type AppointmentStatus = 'Confirmed' | 'Cancelled';

export interface AppointmentType {
  id: number;
  patientName: string;
  email: string;
  phone: string;
  age: number;
  gender: string;
  department: string;
  doctorName: string;
  appointmentDate: string;
  appointmentTime: string;
  reason: string;
  status: AppointmentStatus;
}

export type NewAppointmentType = Omit<AppointmentType, 'id' | 'status'>;