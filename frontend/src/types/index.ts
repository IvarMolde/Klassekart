export interface Student {
  id: number;
  name: string;
  email?: string;
  seatRow?: number;
  seatCol?: number;
  createdAt: string;
  updatedAt: string;
}

export interface CreateStudentDTO {
  name: string;
  email?: string;
}

export interface UpdateStudentDTO {
  name?: string;
  email?: string;
  seatRow?: number | null;
  seatCol?: number | null;
}

export interface DragItem {
  type: 'student';
  student: Student;
}

export interface SeatPosition {
  row: number;
  col: number;
}
