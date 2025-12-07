// src/app/pages/students/students.ts
import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormGroup, Validators, ReactiveFormsModule } from '@angular/forms';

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
  selectedStudentId: string | null = null;

  isLoading = false;
  errorMessage = '';

  constructor(private fb: FormBuilder) {}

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
  }

  // Track by
  trackById(index: number, item: any) {
    return item.id;
  }

  // Edit Student
  editStudent(student: any) {
    this.selectedStudentId = student.id;

    this.studentForm.patchValue({
      name: student.name,
      class: student.class,
      section: student.section,
      rollNo: student.rollNo,
      parentName: student.parentName,
      phone: student.phone,
      status: student.status
    });
  }

  // DELETE
  deleteStudent(student: any) {
    this.students = this.students.filter(s => s.id !== student.id);
  }

  // Submit form
  onSubmit() {
    if (this.studentForm.invalid) {
      this.studentForm.markAllAsTouched();  // show all errors
      return;
    }

    const formData = this.studentForm.value;

    if (this.selectedStudentId) {
      // Update Logic
      this.students = this.students.map(s =>
        s.id === this.selectedStudentId ? { ...s, ...formData } : s
      );
    } else {
      // Create New Student
      const newStudent = {
        id: Date.now(),
        ...formData
      };
      this.students.push(newStudent);
    }

    this.resetForm();
  }

  resetForm() {
    this.selectedStudentId = null;
    this.studentForm.reset();
    this.studentForm.patchValue({ status: 'ACTIVE' });
  }
}
