// src/app/pages/attendance/attendance.ts
import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

interface AttendanceRow {
  name: string;
  rollNo: number;
  present: boolean;
}

@Component({
  selector: 'app-attendance',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './attendance.html',
  styleUrls: ['./attendance.scss']
})
export class AttendanceComponent {
  selectedClass = '10';
  selectedSection = 'A';
  selectedDate = new Date().toISOString().substring(0,10);

  rows: AttendanceRow[] = [
    { name: 'Rahul Sharma', rollNo: 1, present: true },
    { name: 'Priya Singh', rollNo: 5, present: false }
  ];

  get presentCount(): number {
    return this.rows.filter(r => r.present).length;
  }

  toggle(row: AttendanceRow): void {
    row.present = !row.present;
  }

  saveAttendance(): void {
    alert(`Saved attendance: ${this.presentCount}/${this.rows.length}`);
  }
}
