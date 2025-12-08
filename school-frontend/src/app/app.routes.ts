import { Routes } from '@angular/router';
import { DashboardComponent } from './pages/dashboard/dashboard';
import { AttendanceComponent } from './pages/attendance/attendance';
import { Announcements } from './pages/announcements/announcements';
import { StudentsComponent } from './pages/students/students';

export const routes: Routes = [
  { path: 'dashboard', component: DashboardComponent },
  { path: 'students', component: StudentsComponent },
  { path: 'attendance', component: AttendanceComponent },
  { path: 'announcements', component: Announcements },
  { path: '', redirectTo: '/dashboard', pathMatch: 'full' }
];
