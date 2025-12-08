// src/app/pages/students/students.ts
import { Component, OnInit, ChangeDetectorRef } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormGroup, Validators, ReactiveFormsModule } from '@angular/forms';
import { HttpClient } from '@angular/common/http';
import { Router, NavigationEnd } from '@angular/router';
import { filter } from 'rxjs/operators';

@Component({
  selector: 'app-students',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './students.html',
  styleUrls: ['./students.scss']
})
export class StudentsComponent implements OnInit {

  students: any[] = [];
  classes = ['1', '2', '3', '4', '5', '6', '7', '8', '9', '10'];
  sections = ['A', 'B', 'C', 'D'];

  studentForm!: FormGroup;
  selectedStudentId: number | null = null;

  isLoading = false;
  errorMessage = '';

  private apiUrl = 'http://localhost:3000/students';

  constructor(
    private fb: FormBuilder,
    private http: HttpClient,
    private router: Router,
    private cd: ChangeDetectorRef 
  ) {

    // 🔥 Always refresh list when user navigates to /students
    this.router.events
      .pipe(filter(event => event instanceof NavigationEnd))
      .subscribe(() => {
        if (this.router.url === '/students') {
          this.isLoading = true;
          // 🚨 call API only after page renders
          setTimeout(() => this.getStudents(), 0);
        }
      });
  }

  ngOnInit(): void {
    this.studentForm = this.fb.group({
      name: ['', Validators.required],
      class: ['', Validators.required],
      section: ['', Validators.required],
      rollNo: ['', [Validators.required, Validators.min(1)]],
      parentName: ['', Validators.required],
      phone: ['', [Validators.required, Validators.pattern(/^[0-9]{10}$/)]],
      status: ['ACTIVE', Validators.required]
    });

    // ❗ do NOT call getStudents() here — the router listener will handle it
  }

  // Load all students from db.json
  getStudents() {
  this.http.get<any[]>(this.apiUrl).subscribe({
    next: res => {
      this.students = res;
      this.isLoading = false;
      this.cd.detectChanges();   // 🔥 forces UI update immediately
    },
    error: err => {
      console.error(err);
      this.isLoading = false;
      this.cd.detectChanges();
    }
  });
}


  trackById(index: number, item: any) {
    return item.id;
  }

  editStudent(student: any) {
    this.selectedStudentId = student.id;
    this.studentForm.patchValue(student);
  }

  // DELETE student
  deleteStudent(student: any) {
    if (!confirm("Are you sure you want to delete this student?")) return;

    this.http.delete(`${this.apiUrl}/${student.id}`).subscribe({
      next: () => {
        this.students = this.students.filter(s => s.id !== student.id);
      },
      error: err => console.error(err)
    });
  }

  // CREATE / UPDATE
  onSubmit() {
    if (this.studentForm.invalid) {
      this.studentForm.markAllAsTouched();
      return;
    }

    const formData = this.studentForm.value;

    // UPDATE
    if (this.selectedStudentId) {
      this.http.put(`${this.apiUrl}/${this.selectedStudentId}`, formData).subscribe({
        next: () => {
          alert("Student updated successfully!");
          const index = this.students.findIndex(s => s.id === this.selectedStudentId);
          if (index !== -1) this.students[index] = { id: this.selectedStudentId, ...formData };
          this.resetForm();
        },
        error: err => console.error(err)
      });
      return;
    }

    // CREATE
    this.http.post(this.apiUrl, formData).subscribe({
      next: (newStudent: any) => {
        alert("Student added successfully!");
        this.students.push(newStudent);
        this.resetForm();
      },
      error: err => console.error(err)
    });
  }

  resetForm() {
    this.selectedStudentId = null;
    this.studentForm.reset({ status: 'ACTIVE' });
  }
}
