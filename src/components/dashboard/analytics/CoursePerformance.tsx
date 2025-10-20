import React from 'react';
import { BookOpen } from 'lucide-react';

const courseData = [
  { name: 'Inglés Básico', students: 25, capacity: 30, satisfaction: 4.8 },
  { name: 'Inglés Intermedio', students: 18, capacity: 20, satisfaction: 4.6 },
  { name: 'Preparación TOEFL', students: 12, capacity: 15, satisfaction: 4.9 },
];

export function CoursePerformance() {
  return (
    <div className="bg-white rounded-lg shadow-sm p-6">
      <div className="flex items-center justify-between mb-6">
        <h3 className="text-lg font-medium text-navy">Rendimiento de Cursos</h3>
        <BookOpen className="h-5 w-5 text-primary" />
      </div>

      <div className="space-y-4">
        {courseData.map((course) => (
          <div key={course.name} className="border-b border-gray pb-4 last:border-0">
            <div className="flex justify-between items-center mb-2">
              <span className="font-medium text-navy">{course.name}</span>
              <span className="text-sm text-gray">
                {course.students}/{course.capacity} alumnos
              </span>
            </div>
            <div className="flex items-center gap-4">
              <div className="flex-1">
                <div className="h-2 bg-gray-200 rounded-full">
                  <div
                    className="h-2 bg-primary rounded-full"
                    style={{ width: `${(course.students / course.capacity) * 100}%` }}
                  />
                </div>
              </div>
              <div className="flex items-center gap-1">
                <span className="text-sm font-medium text-navy">{course.satisfaction}</span>
                <span className="text-yellow-500">★</span>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}