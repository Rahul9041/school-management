// src/app/services/attendance.service.ts
import { Injectable } from '@angular/core';
import { HttpClient, HttpParams } from '@angular/common/http';
import { Observable } from 'rxjs';

export interface AttendanceRow {
  rollNo: number;
  name: string;
  present: boolean;
  studentId?: number | string;
}

export interface AttendanceRecord {
  _id?: string;
  class: string;
  section: string;
  date: string; // YYYY-MM-DD
  rows: AttendanceRow[];
  createdAt?: string;
}

@Injectable({ providedIn: 'root' })
export class AttendanceService {
  private base = 'http://localhost:4000/api'; // change to your backend origin

  constructor(private http: HttpClient) {}

  // Save attendance for a class/section/date
  saveAttendance(record: AttendanceRecord): Observable<any> {
    return this.http.post(`${this.base}/attendance`, record);
  }

  // Get attendance rows for a class/section/date
  getAttendance(className: string, section: string, date: string): Observable<AttendanceRecord | null> {
    const params = new HttpParams()
      .set('class', className)
      .set('section', section)
      .set('date', date);
    return this.http.get<AttendanceRecord | null>(`${this.base}/attendance`, { params });
  }

  // Get summary for dashboard (e.g. present / total for a date or date+class)
  getAttendanceSummary(date: string, className?: string, section?: string): Observable<any> {
    const params = new HttpParams()
      .set('date', date)
      .set('class', className ?? '')
      .set('section', section ?? '');
    return this.http.get(`${this.base}/attendance/summary`, { params });
  }
}
