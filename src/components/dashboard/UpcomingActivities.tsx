import React from 'react';
import { Calendar, Users, Clock } from 'lucide-react';
import { formatDate } from '@/lib/dateUtils';

type UpcomingCourse = {
  id: string;
  name: string;
  startDate: string;
  students: number;
  maxStudents: number;
  schedule: string;
};

const mockUpcomingCourses: UpcomingCourse[] = [
  {
    id: '1',
    name: 'Inglés Básico - Grupo A',
    startDate: '2024-03-15T09:00:00Z',
    students: 8,
    maxStudents: 15,
    schedule: 'Lunes y Miércoles 09:00-10:30',
  },
  {
    id: '2',
    name: 'Inglés Intermedio - Grupo B',
    startDate: '2024-03-18T15:00:00Z',
    students: 12,
    maxStudents: 15,
    schedule: 'Martes y Jueves 15:00-16:30',
  },
];

export function UpcomingActivities() {
  return (
    <div className="bg-white shadow-sm rounded-lg overflow-hidden">
      <div className="p-6">
        <h2 className="text-lg font-medium text-navy mb-4">Próximas Actividades</h2>
        <div className="divide-y divide-gray">
          {mockUpcomingCourses.map((course) => (
            <div key={course.id} className="py-4 first:pt-0 last:pb-0">
              <div className="flex items-start justify-between">
                <div className="flex-1">
                  <h3 className="text-sm font-medium text-primary">
                    {course.name}
                  </h3>
                  <div className="mt-2 flex flex-col gap-2">
                    <div className="flex items-center text-sm text-gray">
                      <Calendar className="flex-shrink-0 mr-1.5 h-4 w-4 text-gray" />
                      {formatDate(course.startDate)}
                    </div>
                    <div className="flex items-center text-sm text-gray">
                      <Clock className="flex-shrink-0 mr-1.5 h-4 w-4 text-gray" />
                      {course.schedule}
                    </div>
                  </div>
                </div>
                <div className="ml-4 flex items-center">
                  <Users className="flex-shrink-0 mr-1.5 h-4 w-4 text-gray" />
                  <span className="text-sm text-navy">
                    {course.students}/{course.maxStudents}
                  </span>
                </div>
              </div>
              <div className="mt-2">
                <div className="h-2 bg-gray-100 rounded-full overflow-hidden">
                  <div 
                    className="h-full bg-primary rounded-full"
                    style={{ width: `${(course.students / course.maxStudents) * 100}%` }}
                  />
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}