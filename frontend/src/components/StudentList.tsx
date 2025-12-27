import { useDrop } from 'react-dnd';
import { Student, DragItem } from '../types';
import { StudentCard } from './StudentCard';

interface StudentListProps {
  students: Student[];
  onDeleteStudent: (id: number) => void;
  onEditStudent: (student: Student) => void;
  onRemoveSeat: (id: number) => void;
}

export function StudentList({
  students,
  onDeleteStudent,
  onEditStudent,
  onRemoveSeat,
}: StudentListProps) {
  const [{ isOver }, drop] = useDrop<DragItem, void, { isOver: boolean }>(() => ({
    accept: 'student',
    drop: (item) => {
      if (item.student.seatRow !== undefined) {
        onRemoveSeat(item.student.id);
      }
    },
    collect: (monitor) => ({
      isOver: monitor.isOver(),
    }),
  }));

  const unassignedStudents = students.filter(
    (s) => s.seatRow === undefined || s.seatCol === undefined
  );

  return (
    <div
      ref={drop}
      className={`bg-white p-6 rounded-lg shadow-lg transition-colors ${
        isOver ? 'bg-blue-50' : ''
      }`}
    >
      <h2 className="text-2xl font-bold text-gray-800 mb-4">Elever</h2>
      <p className="text-sm text-gray-600 mb-4">
        Totalt {students.length} elever • {unassignedStudents.length} uten plass
      </p>
      <div className="space-y-3 max-h-[600px] overflow-y-auto">
        {unassignedStudents.length === 0 ? (
          <p className="text-gray-500 text-center py-8">
            Alle elever er plassert i klasserommet
          </p>
        ) : (
          unassignedStudents.map((student) => (
            <StudentCard
              key={student.id}
              student={student}
              onDelete={onDeleteStudent}
              onEdit={onEditStudent}
            />
          ))
        )}
      </div>
      {isOver && (
        <div className="mt-4 text-center text-sm text-blue-600 font-medium">
          Slipp her for å fjerne fra klassekartet
        </div>
      )}
    </div>
  );
}
