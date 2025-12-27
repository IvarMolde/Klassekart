import { db } from '../database';
import {
  Student,
  StudentRow,
  CreateStudentDTO,
  UpdateStudentDTO,
  mapStudentFromRow
} from '../models/Student';

export class StudentService {
  getAllStudents(): Student[] {
    const stmt = db.prepare(`
      SELECT * FROM students
      ORDER BY created_at DESC
    `);
    const rows = stmt.all() as StudentRow[];
    return rows.map(mapStudentFromRow);
  }

  getStudentById(id: number): Student | null {
    const stmt = db.prepare('SELECT * FROM students WHERE id = ?');
    const row = stmt.get(id) as StudentRow | undefined;
    return row ? mapStudentFromRow(row) : null;
  }

  createStudent(data: CreateStudentDTO): Student {
    const stmt = db.prepare(`
      INSERT INTO students (name, email)
      VALUES (?, ?)
    `);

    const result = stmt.run(data.name, data.email || null);
    const student = this.getStudentById(result.lastInsertRowid as number);

    if (!student) {
      throw new Error('Failed to create student');
    }

    return student;
  }

  updateStudent(id: number, data: UpdateStudentDTO): Student | null {
    const student = this.getStudentById(id);
    if (!student) {
      return null;
    }

    const updates: string[] = [];
    const values: any[] = [];

    if (data.name !== undefined) {
      updates.push('name = ?');
      values.push(data.name);
    }

    if (data.email !== undefined) {
      updates.push('email = ?');
      values.push(data.email || null);
    }

    if (data.seatRow !== undefined) {
      updates.push('seat_row = ?');
      values.push(data.seatRow);
    }

    if (data.seatCol !== undefined) {
      updates.push('seat_col = ?');
      values.push(data.seatCol);
    }

    if (updates.length === 0) {
      return student;
    }

    updates.push('updated_at = CURRENT_TIMESTAMP');
    values.push(id);

    const stmt = db.prepare(`
      UPDATE students
      SET ${updates.join(', ')}
      WHERE id = ?
    `);

    stmt.run(...values);
    return this.getStudentById(id);
  }

  deleteStudent(id: number): boolean {
    const stmt = db.prepare('DELETE FROM students WHERE id = ?');
    const result = stmt.run(id);
    return result.changes > 0;
  }

  assignSeat(id: number, row: number, col: number): Student | null {
    // Check if seat is already occupied
    const checkStmt = db.prepare(`
      SELECT id FROM students
      WHERE seat_row = ? AND seat_col = ? AND id != ?
    `);
    const occupied = checkStmt.get(row, col, id);

    if (occupied) {
      throw new Error('Seat is already occupied');
    }

    return this.updateStudent(id, { seatRow: row, seatCol: col });
  }

  removeSeat(id: number): Student | null {
    return this.updateStudent(id, { seatRow: null, seatCol: null });
  }

  getStudentAtSeat(row: number, col: number): Student | null {
    const stmt = db.prepare(`
      SELECT * FROM students
      WHERE seat_row = ? AND seat_col = ?
    `);
    const studentRow = stmt.get(row, col) as StudentRow | undefined;
    return studentRow ? mapStudentFromRow(studentRow) : null;
  }
}

export const studentService = new StudentService();
