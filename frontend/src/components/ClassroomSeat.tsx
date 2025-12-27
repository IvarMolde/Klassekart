import { useDrop } from 'react-dnd';
import { Student, DragItem } from '../types';
import { StudentCard } from './StudentCard';

interface ClassroomSeatProps {
  row: number;
  col: number;
  student: Student | null;
  onDrop: (student: Student, row: number, col: number) => void;
  onDelete: (id: number) => void;
  onEdit: (student: Student) => void;
}

export function ClassroomSeat({ row, col, student, onDrop, onDelete, onEdit }: ClassroomSeatProps) {
  const [{ isOver, canDrop }, drop] = useDrop<DragItem, void, { isOver: boolean; canDrop: boolean }>(() => ({
    accept: 'student',
    canDrop: (item) => {
      return !student || item.student.id === student.id;
    },
    drop: (item) => {
      onDrop(item.student, row, col);
    },
    collect: (monitor) => ({
      isOver: monitor.isOver(),
      canDrop: monitor.canDrop(),
    }),
  }), [student, row, col]);

  const borderColor = isOver && canDrop
    ? 'border-green-500 bg-green-50'
    : isOver && !canDrop
    ? 'border-red-500 bg-red-50'
    : 'border-gray-300 bg-white';

  return (
    <div
      ref={drop}
      className={`border-2 rounded-lg p-2 min-h-[80px] flex items-center justify-center transition-colors ${borderColor}`}
    >
      {student ? (
        <StudentCard
          student={student}
          onDelete={onDelete}
          onEdit={onEdit}
          compact
        />
      ) : (
        <div className="text-gray-400 text-sm text-center">
          Tom plass<br />
          <span className="text-xs">({row + 1}, {col + 1})</span>
        </div>
      )}
    </div>
  );
}
