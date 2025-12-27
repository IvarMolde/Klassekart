import { useState, useEffect } from 'react';
import { DndProvider } from 'react-dnd';
import { HTML5Backend } from 'react-dnd-html5-backend';
import { Student, CreateStudentDTO, UpdateStudentDTO } from './types';
import { api } from './services/api';
import { ClassroomGrid } from './components/ClassroomGrid';
import { StudentList } from './components/StudentList';
import { AddStudentForm } from './components/AddStudentForm';
import { EditStudentModal } from './components/EditStudentModal';

const CLASSROOM_ROWS = 4;
const CLASSROOM_COLS = 6;

function App() {
  const [students, setStudents] = useState<Student[]>([]);
  const [editingStudent, setEditingStudent] = useState<Student | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    loadStudents();
  }, []);

  const loadStudents = async () => {
    try {
      setLoading(true);
      setError(null);
      const data = await api.students.getAll();
      setStudents(data);
    } catch (err) {
      setError('Kunne ikke laste elever. Sjekk at serveren kjører.');
      console.error('Failed to load students:', err);
    } finally {
      setLoading(false);
    }
  };

  const handleAddStudent = async (data: CreateStudentDTO) => {
    try {
      const newStudent = await api.students.create(data);
      setStudents((prev) => [newStudent, ...prev]);
    } catch (err) {
      alert('Kunne ikke legge til elev');
      console.error('Failed to create student:', err);
    }
  };

  const handleUpdateStudent = async (id: number, data: UpdateStudentDTO) => {
    try {
      const updatedStudent = await api.students.update(id, data);
      setStudents((prev) =>
        prev.map((s) => (s.id === id ? updatedStudent : s))
      );
    } catch (err) {
      alert('Kunne ikke oppdatere elev');
      console.error('Failed to update student:', err);
    }
  };

  const handleDeleteStudent = async (id: number) => {
    if (!confirm('Er du sikker på at du vil slette denne eleven?')) {
      return;
    }

    try {
      await api.students.delete(id);
      setStudents((prev) => prev.filter((s) => s.id !== id));
    } catch (err) {
      alert('Kunne ikke slette elev');
      console.error('Failed to delete student:', err);
    }
  };

  const handleAssignSeat = async (studentId: number, row: number, col: number) => {
    try {
      const updatedStudent = await api.students.assignSeat(studentId, row, col);
      setStudents((prev) =>
        prev.map((s) => (s.id === studentId ? updatedStudent : s))
      );
    } catch (err: any) {
      if (err.message?.includes('occupied')) {
        alert('Denne plassen er allerede opptatt');
      } else {
        alert('Kunne ikke tildele plass');
      }
      console.error('Failed to assign seat:', err);
    }
  };

  const handleRemoveSeat = async (studentId: number) => {
    try {
      const updatedStudent = await api.students.removeSeat(studentId);
      setStudents((prev) =>
        prev.map((s) => (s.id === studentId ? updatedStudent : s))
      );
    } catch (err) {
      alert('Kunne ikke fjerne plass');
      console.error('Failed to remove seat:', err);
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary-600 mx-auto mb-4"></div>
          <p className="text-gray-600">Laster...</p>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="min-h-screen flex items-center justify-center p-4">
        <div className="bg-red-50 border border-red-200 rounded-lg p-6 max-w-md">
          <h2 className="text-red-800 font-bold mb-2">Feil</h2>
          <p className="text-red-700 mb-4">{error}</p>
          <button
            onClick={loadStudents}
            className="bg-red-600 hover:bg-red-700 text-white font-medium py-2 px-4 rounded-md transition-colors"
          >
            Prøv igjen
          </button>
        </div>
      </div>
    );
  }

  return (
    <DndProvider backend={HTML5Backend}>
      <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 p-4 md:p-8">
        <div className="max-w-7xl mx-auto">
          <header className="mb-8 text-center">
            <h1 className="text-4xl font-bold text-gray-800 mb-2">
              📚 Klassekart
            </h1>
            <p className="text-gray-600">
              Administrer elever og sitteplasser i klasserommet
            </p>
          </header>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            <div className="lg:col-span-1 space-y-6">
              <AddStudentForm onAdd={handleAddStudent} />
              <StudentList
                students={students}
                onDeleteStudent={handleDeleteStudent}
                onEditStudent={setEditingStudent}
                onRemoveSeat={handleRemoveSeat}
              />
            </div>

            <div className="lg:col-span-2">
              <ClassroomGrid
                rows={CLASSROOM_ROWS}
                cols={CLASSROOM_COLS}
                students={students}
                onAssignSeat={handleAssignSeat}
                onDeleteStudent={handleDeleteStudent}
                onEditStudent={setEditingStudent}
              />
            </div>
          </div>
        </div>

        {editingStudent && (
          <EditStudentModal
            student={editingStudent}
            onSave={handleUpdateStudent}
            onClose={() => setEditingStudent(null)}
          />
        )}
      </div>
    </DndProvider>
  );
}

export default App;
