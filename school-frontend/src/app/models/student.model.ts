export type StudentStatus = 'ACTIVE' | 'INACTIVE';

export interface Student {
  id?: number; // optional while creating
  name: string;
  class: string;
  section: string;
  rollNo: number;
  parentName: string;
  phone: number;
  status: StudentStatus;
}
