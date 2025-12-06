import { TestBed } from '@angular/core/testing';
import { StudentService } from './student';
import { StudentsComponent } from '../pages/students/students';



describe('Student', () => {
  let service: StudentService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(StudentService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
