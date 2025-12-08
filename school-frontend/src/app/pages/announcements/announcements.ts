// src/app/pages/announcements/announcements.ts
import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-announcements',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './announcements.html',
  styleUrls: ['./announcements.scss']
})
export class Announcements {

  announcements = [
    {
      title: "School Picnic",
      message: "All students from Class 6–10 are informed that the school picnic is scheduled on 18th December.",
      date: "2025-12-10",
      type: "Event"
    },
    {
      title: "Holiday Notice",
      message: "The school will remain closed tomorrow due to heavy rainfall. Please stay home and stay safe.",
      date: "2025-12-09",
      type: "Holiday"
    },
    {
      title: "Exam Timetable",
      message: "Final exam timetable has been published. Students must contact class teachers for details.",
      date: "2025-12-07",
      type: "Urgent"
    }
  ];
}
