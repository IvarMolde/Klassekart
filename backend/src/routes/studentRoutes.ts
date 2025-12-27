import { Router } from 'express';
import { studentController } from '../controllers/StudentController';

const router = Router();

// Get all students
router.get('/', (req, res) => studentController.getAllStudents(req, res));

// Get single student
router.get('/:id', (req, res) => studentController.getStudent(req, res));

// Create student
router.post('/', (req, res) => studentController.createStudent(req, res));

// Update student
router.put('/:id', (req, res) => studentController.updateStudent(req, res));

// Delete student
router.delete('/:id', (req, res) => studentController.deleteStudent(req, res));

// Assign seat to student
router.put('/:id/seat', (req, res) => studentController.assignSeat(req, res));

// Remove student from seat
router.delete('/:id/seat', (req, res) => studentController.removeSeat(req, res));

export default router;
