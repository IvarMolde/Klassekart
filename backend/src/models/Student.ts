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

export interface StudentRow {
  id: number;
  name: string;
  email: string | null;
  seat_row: number | null;
  seat_col: number | null;
  created_at: string;
  updated_at: string;
}

export function mapStudentFromRow(row: StudentRow): Student {
  return {
    id: row.id,
    name: row.name,
    email: row.email || undefined,
    seatRow: row.seat_row || undefined,
    seatCol: row.seat_col || undefined,
    createdAt: row.created_at,
    updatedAt: row.updated_at
  };
}
