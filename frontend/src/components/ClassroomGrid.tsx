import { Student } from '../types';
import { ClassroomSeat } from './ClassroomSeat';

interface ClassroomGridProps {
  rows: number;
  cols: number;
  students: Student[];
  onAssignSeat: (studentId: number, row: number, col: number) => void;
  onDeleteStudent: (id: number) => void;
  onEditStudent: (student: Student) => void;
}

export function ClassroomGrid({
  rows,
  cols,
  students,
  onAssignSeat,
  onDeleteStudent,
  onEditStudent,
}: ClassroomGridProps) {
  const getStudentAtSeat = (row: number, col: number): Student | null => {
    return students.find((s) => s.seatRow === row && s.seatCol === col) || null;
  };

  const handleDrop = (student: Student, row: number, col: number) => {
    onAssignSeat(student.id, row, col);
  };

  return (
    <div className="bg-gray-100 p-6 rounded-lg">
      <div className="mb-4 flex justify-between items-center">
        <h2 className="text-2xl font-bold text-gray-800">Klassekart</h2>
        <div className="text-sm text-gray-600">
          {rows} rader × {cols} kolonner
        </div>
      </div>
      <div
        className="grid gap-3"
        style={{
          gridTemplateColumns: `repeat(${cols}, minmax(0, 1fr))`,
        }}
      >
        {Array.from({ length: rows }, (_, row) =>
          Array.from({ length: cols }, (_, col) => {
            const student = getStudentAtSeat(row, col);
            return (
              <ClassroomSeat
                key={`${row}-${col}`}
                row={row}
                col={col}
                student={student}
                onDrop={handleDrop}
                onDelete={onDeleteStudent}
                onEdit={onEditStudent}
              />
            );
          })
        )}
      </div>
      <div className="mt-4 text-center text-sm text-gray-500">
        👨‍🏫 Lærerens plass
      </div>
    </div>
  );
}
