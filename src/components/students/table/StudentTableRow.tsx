import React from 'react';
import { Eye, Pencil } from 'lucide-react';
import { Student } from '@/types/student';
import { StatusBadge } from '@/components/ui/StatusBadge';
import { useStudentStore } from '@/stores/useStudentStore';

type StudentTableRowProps = {
  student: Student;
  onView: (student: Student) => void;
  onEdit: (student: Student) => void;
};

export function StudentTableRow({ student, onView, onEdit }: StudentTableRowProps) {
  const { students } = useStudentStore();
  const guardian = student.guardianId ? students.find(s => s.id === student.guardianId) : null;

  return (
    <tr>
      <td className="px-6 py-4 whitespace-nowrap">
        <div className="text-sm font-medium text-gray-900">
          {`${student.firstName} ${student.lastName} ${student.secondLastName}`}
        </div>
      </td>
      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
        {student.documentId}
      </td>
      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
        {student.email}
      </td>
      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
        {guardian ? (
          <div>
            <div className="font-medium text-navy">
              {`${guardian.firstName} ${guardian.lastName}`}
            </div>
            <div className="text-xs text-gray">{guardian.email}</div>
          </div>
        ) : (
          <span className="text-gray">No aplica</span>
        )}
      </td>
      <td className="px-6 py-4 whitespace-nowrap">
        <StatusBadge status={student.status} />
      </td>
      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
        {student.courses?.map(course => course.name).join(', ') || 'Sin cursos'}
      </td>
      <td className="px-6 py-4 whitespace-nowrap text-sm font-medium">
        <div className="flex space-x-3">
          <button
            onClick={() => onView(student)}
            className="text-gray-600 hover:text-gray-900"
          >
            <Eye className="h-5 w-5" />
          </button>
          <button
            onClick={() => onEdit(student)}
            className="text-indigo-600 hover:text-indigo-900"
          >
            <Pencil className="h-5 w-5" />
          </button>
        </div>
      </td>
    </tr>
  );
}