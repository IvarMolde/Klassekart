import { Request, Response } from 'express';
import { studentService } from '../services/StudentService';
import { CreateStudentDTO, UpdateStudentDTO } from '../models/Student';

export class StudentController {
  async getAllStudents(req: Request, res: Response): Promise<void> {
    try {
      const students = studentService.getAllStudents();
      res.json(students);
    } catch (error) {
      console.error('Error getting students:', error);
      res.status(500).json({ error: 'Failed to fetch students' });
    }
  }

  async getStudent(req: Request, res: Response): Promise<void> {
    try {
      const id = parseInt(req.params.id);

      if (isNaN(id)) {
        res.status(400).json({ error: 'Invalid student ID' });
        return;
      }

      const student = studentService.getStudentById(id);

      if (!student) {
        res.status(404).json({ error: 'Student not found' });
        return;
      }

      res.json(student);
    } catch (error) {
      console.error('Error getting student:', error);
      res.status(500).json({ error: 'Failed to fetch student' });
    }
  }

  async createStudent(req: Request, res: Response): Promise<void> {
    try {
      const data: CreateStudentDTO = req.body;

      if (!data.name || data.name.trim() === '') {
        res.status(400).json({ error: 'Name is required' });
        return;
      }

      const student = studentService.createStudent({
        name: data.name.trim(),
        email: data.email?.trim()
      });

      res.status(201).json(student);
    } catch (error) {
      console.error('Error creating student:', error);
      res.status(500).json({ error: 'Failed to create student' });
    }
  }

  async updateStudent(req: Request, res: Response): Promise<void> {
    try {
      const id = parseInt(req.params.id);

      if (isNaN(id)) {
        res.status(400).json({ error: 'Invalid student ID' });
        return;
      }

      const data: UpdateStudentDTO = req.body;
      const student = studentService.updateStudent(id, data);

      if (!student) {
        res.status(404).json({ error: 'Student not found' });
        return;
      }

      res.json(student);
    } catch (error) {
      console.error('Error updating student:', error);
      res.status(500).json({ error: 'Failed to update student' });
    }
  }

  async deleteStudent(req: Request, res: Response): Promise<void> {
    try {
      const id = parseInt(req.params.id);

      if (isNaN(id)) {
        res.status(400).json({ error: 'Invalid student ID' });
        return;
      }

      const deleted = studentService.deleteStudent(id);

      if (!deleted) {
        res.status(404).json({ error: 'Student not found' });
        return;
      }

      res.status(204).send();
    } catch (error) {
      console.error('Error deleting student:', error);
      res.status(500).json({ error: 'Failed to delete student' });
    }
  }

  async assignSeat(req: Request, res: Response): Promise<void> {
    try {
      const id = parseInt(req.params.id);
      const { row, col } = req.body;

      if (isNaN(id)) {
        res.status(400).json({ error: 'Invalid student ID' });
        return;
      }

      if (typeof row !== 'number' || typeof col !== 'number') {
        res.status(400).json({ error: 'Row and column must be numbers' });
        return;
      }

      if (row < 0 || col < 0) {
        res.status(400).json({ error: 'Row and column must be non-negative' });
        return;
      }

      const student = studentService.assignSeat(id, row, col);

      if (!student) {
        res.status(404).json({ error: 'Student not found' });
        return;
      }

      res.json(student);
    } catch (error: any) {
      if (error.message === 'Seat is already occupied') {
        res.status(409).json({ error: error.message });
        return;
      }
      console.error('Error assigning seat:', error);
      res.status(500).json({ error: 'Failed to assign seat' });
    }
  }

  async removeSeat(req: Request, res: Response): Promise<void> {
    try {
      const id = parseInt(req.params.id);

      if (isNaN(id)) {
        res.status(400).json({ error: 'Invalid student ID' });
        return;
      }

      const student = studentService.removeSeat(id);

      if (!student) {
        res.status(404).json({ error: 'Student not found' });
        return;
      }

      res.json(student);
    } catch (error) {
      console.error('Error removing seat:', error);
      res.status(500).json({ error: 'Failed to remove seat' });
    }
  }
}

export const studentController = new StudentController();
