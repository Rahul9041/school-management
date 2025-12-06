import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';

import { Dashboard } from './pages/dashboard/dashboard';

import { AttendanceComponent } from './pages/attendance/attendance';
import { Announcements } from './pages/announcements/announcements';
import { StudentService } from './services/student';
import { StudentsComponent } from './pages/students/students';

const routes: Routes = [
  { path: 'dashboard', component: Dashboard },
  { path: 'students', component: StudentsComponent },
  { path: 'attendance', component: AttendanceComponent },
  { path: 'announcements', component: Announcements },

  { path: '', redirectTo: 'dashboard', pathMatch: 'full' },
  { path: '**', redirectTo: 'dashboard' }
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule {}
