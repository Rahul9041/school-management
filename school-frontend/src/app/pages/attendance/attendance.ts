// src/app/pages/attendance/attendance.ts
import { Component, OnInit, ChangeDetectorRef } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { HttpClient, HttpClientModule } from '@angular/common/http';

@Component({
  selector: 'app-attendance',
  standalone: true,
  imports: [CommonModule, FormsModule, HttpClientModule],
  templateUrl: './attendance.html',
  styleUrls: ['./attendance.scss']
})
export class AttendanceComponent implements OnInit {

  selectedDate: string = '';
  rows: any[] = [];
  private apiUrl = 'http://localhost:3000';

  constructor(private http: HttpClient, private cdr: ChangeDetectorRef) {}

  ngOnInit(): void {
    this.selectedDate = this.getToday();
    this.loadAttendanceOrStudents();
  }

  getToday(): string {
    const today = new Date();
    today.setMinutes(today.getMinutes() - today.getTimezoneOffset());
    return today.toISOString().substring(0, 10);
  }

  onDateChange() {
    this.loadAttendanceOrStudents();
  }

  loadAttendanceOrStudents() {
    this.http.get<any[]>(`${this.apiUrl}/attendance?date=${this.selectedDate}`)
      .subscribe(saved => {
        if (saved.length > 0) {
          this.rows = saved[0].attendance;
        } else {
          this.loadStudents();
          return;
        }

        this.cdr.detectChanges(); // 🔥 Force UI to refresh instantly
      });
  }

  loadStudents() {
    this.http.get<any[]>(`${this.apiUrl}/students`)
      .subscribe(res => {
        this.rows = res.map(s => ({
          id: s.id,
          rollNo: s.rollNo,
          name: s.name,
          class: s.class,
          section: s.section,
          present: false
        }));

        this.cdr.detectChanges(); // 🔥 UI refresh instantly
      });
  }

  toggle(r: any) {
    r.present = !r.present;
    this.cdr.detectChanges(); // 🔥 Button turns Present/Absent instantly
  }

  get presentCount(): number {
    return this.rows.filter(r => r.present).length;
  }

  saveAttendance() {
    const payload = {
      date: this.selectedDate,
      attendance: this.rows
    };

    this.http.get<any[]>(`${this.apiUrl}/attendance?date=${this.selectedDate}`)
      .subscribe(saved => {
        if (saved.length) {
          this.http.put(`${this.apiUrl}/attendance/${saved[0].id}`, {
            id: saved[0].id,
            ...payload
          }).subscribe(() => alert("Attendance updated!"));
        } else {
          this.http.post(`${this.apiUrl}/attendance`, {
            id: Date.now(),
            ...payload
          }).subscribe(() => alert("Attendance saved!"));
        }
      });
  }
}
