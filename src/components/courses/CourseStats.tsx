import React from 'react';
import { BookOpen, Users, Clock, CreditCard } from 'lucide-react';
import { Course } from '@/types/course';
import { formatCurrency } from '@/lib/formatters';

type CourseStatsProps = {
  courses: Course[];
};

export function CourseStats({ courses }: CourseStatsProps) {
  const activeCourses = courses.filter(c => c.status === 'active').length;
  const totalRevenue = courses.reduce((sum, course) => sum + course.price, 0);
  const averagePrice = courses.length > 0 ? totalRevenue / courses.length : 0;
  
  return (
    <div className="grid gap-4 sm:grid-cols-4">
      <div className="rounded-lg bg-white p-6 shadow-sm">
        <div className="flex items-center gap-4">
          <div className="rounded-full bg-blue-100 p-3">
            <BookOpen className="h-6 w-6 text-blue-600" />
          </div>
          <div>
            <p className="text-sm font-medium text-gray-600">Total Cursos</p>
            <p className="text-2xl font-semibold text-gray-900">{courses.length}</p>
          </div>
        </div>
      </div>

      <div className="rounded-lg bg-white p-6 shadow-sm">
        <div className="flex items-center gap-4">
          <div className="rounded-full bg-green-100 p-3">
            <Clock className="h-6 w-6 text-green-600" />
          </div>
          <div>
            <p className="text-sm font-medium text-gray-600">Cursos Activos</p>
            <p className="text-2xl font-semibold text-gray-900">{activeCourses}</p>
          </div>
        </div>
      </div>

      <div className="rounded-lg bg-white p-6 shadow-sm">
        <div className="flex items-center gap-4">
          <div className="rounded-full bg-purple-100 p-3">
            <Users className="h-6 w-6 text-purple-600" />
          </div>
          <div>
            <p className="text-sm font-medium text-gray-600">Cupos Totales</p>
            <p className="text-2xl font-semibold text-gray-900">
              {courses.reduce((sum, course) => sum + course.maxStudents, 0)}
            </p>
          </div>
        </div>
      </div>

      <div className="rounded-lg bg-white p-6 shadow-sm">
        <div className="flex items-center gap-4">
          <div className="rounded-full bg-yellow-100 p-3">
            <CreditCard className="h-6 w-6 text-yellow-600" />
          </div>
          <div>
            <p className="text-sm font-medium text-gray-600">Precio Promedio</p>
            <p className="text-lg font-semibold text-gray-900">
              {formatCurrency(averagePrice)}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}