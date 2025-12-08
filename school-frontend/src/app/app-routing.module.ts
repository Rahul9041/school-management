import { NgModule } from '@angular/core';
import { RouterModule, Routes, ExtraOptions } from '@angular/router';

import { DashboardComponent } from './pages/dashboard/dashboard';
import { AttendanceComponent } from './pages/attendance/attendance';
import { Announcements } from './pages/announcements/announcements';
import { StudentsComponent } from './pages/students/students';

const routes: Routes = [
  { path: 'dashboard', component: DashboardComponent },
  { path: 'students', component: StudentsComponent },
  { path: 'attendance', component: AttendanceComponent },
  { path: 'announcements', component: Announcements },

  { path: '', redirectTo: 'dashboard', pathMatch: 'full' },
  { path: '**', redirectTo: 'dashboard' }
];

const routerOptions: ExtraOptions = {
  onSameUrlNavigation: 'reload'     // 🔥 re-render component every time
};

@NgModule({
  imports: [RouterModule.forRoot(routes, routerOptions)],
  exports: [RouterModule]
})
export class AppRoutingModule {}
