import React from 'react';
import { Eye, Pencil, Trash2 } from 'lucide-react';
import { Course } from '@/types/course';
import { formatCurrency } from '@/lib/formatters';

type CourseListProps = {
  courses: Course[];
  onEdit: (course: Course) => void;
  onDelete: (course: Course) => void;
};

export function CourseList({ courses, onEdit, onDelete }: CourseListProps) {
  return (
    <div className="overflow-x-auto">
      <table className="min-w-full divide-y divide-gray">
        <thead className="bg-light">
          <tr>
            <th className="px-6 py-3 text-left text-xs font-medium text-gray uppercase tracking-wider">
              Nombre
            </th>
            <th className="px-6 py-3 text-left text-xs font-medium text-gray uppercase tracking-wider">
              Tipo
            </th>
            <th className="px-6 py-3 text-left text-xs font-medium text-gray uppercase tracking-wider">
              Profesor
            </th>
            <th className="px-6 py-3 text-left text-xs font-medium text-gray uppercase tracking-wider">
              Horario
            </th>
            <th className="px-6 py-3 text-left text-xs font-medium text-gray uppercase tracking-wider">
              Sala
            </th>
            <th className="px-6 py-3 text-left text-xs font-medium text-gray uppercase tracking-wider">
              Precio
            </th>
            <th className="px-6 py-3 text-left text-xs font-medium text-gray uppercase tracking-wider">
              Estado
            </th>
            <th className="px-6 py-3 text-left text-xs font-medium text-gray uppercase tracking-wider">
              Acciones
            </th>
          </tr>
        </thead>
        <tbody className="bg-white divide-y divide-gray">
          {courses.map((course) => (
            <tr key={course.id}>
              <td className="px-6 py-4 whitespace-nowrap">
                <div className="text-sm font-medium text-navy">{course.name}</div>
              </td>
              <td className="px-6 py-4 whitespace-nowrap text-sm text-gray">
                {course.type === 'group' ? 'Grupal' : 'Individual'}
              </td>
              <td className="px-6 py-4 whitespace-nowrap text-sm text-gray">
                {course.teacherId}
              </td>
              <td className="px-6 py-4 whitespace-nowrap text-sm text-gray">
                {course.schedule.days.join(', ')} {course.schedule.startTime}-{course.schedule.endTime}
              </td>
              <td className="px-6 py-4 whitespace-nowrap text-sm text-gray">
                {course.room}
              </td>
              <td className="px-6 py-4 whitespace-nowrap text-sm text-gray">
                {formatCurrency(course.price)}
              </td>
              <td className="px-6 py-4 whitespace-nowrap">
                <span className={`px-2 inline-flex text-xs leading-5 font-semibold rounded-full ${
                  course.status === 'active' 
                    ? 'bg-green-100 text-green-800' 
                    : 'bg-red-100 text-red-800'
                }`}>
                  {course.status === 'active' ? 'Activo' : 'Inactivo'}
                </span>
              </td>
              <td className="px-6 py-4 whitespace-nowrap text-sm font-medium">
                <div className="flex space-x-3">
                  <button
                    onClick={() => onEdit(course)}
                    className="text-indigo-600 hover:text-indigo-900"
                  >
                    <Pencil className="h-5 w-5" />
                  </button>
                  <button
                    onClick={() => onDelete(course)}
                    className="text-red-600 hover:text-red-900"
                  >
                    <Trash2 className="h-5 w-5" />
                  </button>
                </div>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}