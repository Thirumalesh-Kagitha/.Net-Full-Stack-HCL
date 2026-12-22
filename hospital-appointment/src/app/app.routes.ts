import { Routes } from '@angular/router';
import { Home } from './pages/home/home';
import { Appointments } from './pages/appointments/appointments';

export const routes: Routes = [
  { path: '', redirectTo: 'home', pathMatch: 'full' },
  { path: 'home', component: Home, title: 'Home | CarePoint Hospital' },
  { path: 'appointments', component: Appointments, title: 'Appointments | CarePoint Hospital' },
  { path: '**', redirectTo: 'home' }
];