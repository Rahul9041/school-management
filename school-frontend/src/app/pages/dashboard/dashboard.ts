// src/app/pages/dashboard/dashboard.ts
import { Component, OnInit } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { ChangeDetectorRef } from '@angular/core';
import { StudentService } from '../../services/student';

@Component({
  selector: 'app-dashboard',
  templateUrl: './dashboard.html',
  styleUrls: ['./dashboard.scss']
})
export class DashboardComponent implements OnInit {

  totalStudents = 0;
  todayAttendance = '0 / 0';
  totalAnnouncements = 3;  // 🔥 static

  private BASE = 'http://localhost:3000';

  constructor(
    private http: HttpClient,
    private studentService: StudentService,
    private cdr: ChangeDetectorRef
  ) {}

  ngOnInit(): void {
    this.loadStudents();
  }

  loadStudents() {
    this.studentService.getStudents().subscribe(students => {
      this.totalStudents = students.length;

      this.loadAttendance();       // load attendance after students count
      this.loadAnnouncements();    // static for now
    });
  }

  loadAttendance() {
    const today = this.getToday();

    this.http.get<any[]>(`${this.BASE}/attendance?date=${today}`)
      .subscribe(att => {
        if (att.length > 0) {
          const list = att[0].attendance;
          const present = list.filter((s: any) => s.present).length;
          this.todayAttendance = `${present} / ${list.length}`;
        } else {
          this.todayAttendance = `0 / ${this.totalStudents}`;
        }
        this.cdr.detectChanges();
      });
  }

  loadAnnouncements() {
    this.totalAnnouncements = 3;   // 🔥 Static
    this.cdr.detectChanges();
  }

  getToday(): string {
    const d = new Date();
    d.setMinutes(d.getMinutes() - d.getTimezoneOffset());
    return d.toISOString().slice(0, 10);
  }
}
