import React from 'react';
import { Course } from '@/types/student';
import { formatCurrency } from '@/lib/formatters';
import { DetailCard } from '@/components/ui/DetailCard';

type CoursesCardProps = {
  courses: Course[];
};

export function CoursesCard({ courses }: CoursesCardProps) {
  return (
    <DetailCard title="Cursos">
      {courses.length > 0 ? (
        <ul className="space-y-4">
          {courses.map(course => (
            <li key={course.id} className="border-b pb-4 last:border-0">
              <div className="font-medium text-gray-900">{course.name}</div>
              <div className="text-sm text-gray-500">{course.schedule}</div>
              <div className="text-sm text-gray-500">
                {formatCurrency(course.price)}
              </div>
            </li>
          ))}
        </ul>
      ) : (
        <p className="text-gray-500">No hay cursos registrados</p>
      )}
    </DetailCard>
  );
}