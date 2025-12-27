import { useDrag } from 'react-dnd';
import { Student } from '../types';

interface StudentCardProps {
  student: Student;
  onDelete: (id: number) => void;
  onEdit: (student: Student) => void;
  compact?: boolean;
}

export function StudentCard({ student, onDelete, onEdit, compact = false }: StudentCardProps) {
  const [{ isDragging }, drag] = useDrag(() => ({
    type: 'student',
    item: { student },
    collect: (monitor) => ({
      isDragging: monitor.isDragging(),
    }),
  }));

  if (compact) {
    return (
      <div
        ref={drag}
        className={`bg-white p-2 rounded shadow-sm text-center cursor-move transition-opacity ${
          isDragging ? 'opacity-50' : 'opacity-100'
        }`}
      >
        <p className="font-medium text-sm truncate">{student.name}</p>
      </div>
    );
  }

  return (
    <div
      ref={drag}
      className={`bg-white p-4 rounded-lg shadow hover:shadow-md transition-all cursor-move ${
        isDragging ? 'opacity-50' : 'opacity-100'
      }`}
    >
      <div className="flex justify-between items-start mb-2">
        <h3 className="font-semibold text-gray-800">{student.name}</h3>
        <div className="flex gap-1">
          <button
            onClick={(e) => {
              e.stopPropagation();
              onEdit(student);
            }}
            className="text-blue-600 hover:text-blue-800 text-sm px-2 py-1"
          >
            ✏️
          </button>
          <button
            onClick={(e) => {
              e.stopPropagation();
              onDelete(student.id);
            }}
            className="text-red-600 hover:text-red-800 text-sm px-2 py-1"
          >
            🗑️
          </button>
        </div>
      </div>
      {student.email && (
        <p className="text-sm text-gray-600 truncate">{student.email}</p>
      )}
      {student.seatRow !== undefined && student.seatCol !== undefined && (
        <p className="text-xs text-gray-500 mt-2">
          Rad {student.seatRow + 1}, Kolonne {student.seatCol + 1}
        </p>
      )}
    </div>
  );
}
