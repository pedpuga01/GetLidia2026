import React from 'react';
import { Student } from '@/types/student';
import { StudentTableHeader } from './StudentTableHeader';
import { StudentTableRow } from './StudentTableRow';
import { EmptyState } from '@/components/ui/EmptyState';
import { Users } from 'lucide-react';

type StudentTableProps = {
  students: Student[];
  onView: (student: Student) => void;
  onEdit: (student: Student) => void;
};

export function StudentTable({ students, onView, onEdit }: StudentTableProps) {
  if (students.length === 0) {
    return (
      <EmptyState
        icon={Users}
        title="No hay estudiantes"
        description="No se encontraron estudiantes que coincidan con los criterios de búsqueda."
      />
    );
  }

  return (
    <div className="overflow-x-auto">
      <table className="min-w-full divide-y divide-gray-200">
        <StudentTableHeader />
        <tbody className="bg-white divide-y divide-gray-200">
          {students.map((student) => (
            <StudentTableRow
              key={student.id}
              student={student}
              onView={onView}
              onEdit={onEdit}
            />
          ))}
        </tbody>
      </table>
    </div>
  );
}