import React from 'react';
import { Users, UserCheck, UserX, Calendar } from 'lucide-react';
import { Student } from '@/types/student';
import { formatDate } from '@/lib/dateUtils';

type StudentStatsProps = {
  students: Student[];
};

export function StudentStats({ students }: StudentStatsProps) {
  const activeStudents = students.filter(s => s.status === 'active').length;
  const inactiveStudents = students.filter(s => s.status === 'inactive').length;
  
  const earliestEnrollment = students.length > 0
    ? new Date(Math.min(...students.map(s => new Date(s.enrollmentDate).getTime())))
    : null;

  return (
    <div className="grid gap-4 sm:grid-cols-4">
      <div className="rounded-lg bg-white p-6 shadow-sm">
        <div className="flex items-center gap-4">
          <div className="rounded-full bg-blue-100 p-3">
            <Users className="h-6 w-6 text-blue-600" />
          </div>
          <div>
            <p className="text-sm font-medium text-gray-600">Total Alumnos</p>
            <p className="text-2xl font-semibold text-gray-900">{students.length}</p>
          </div>
        </div>
      </div>

      <div className="rounded-lg bg-white p-6 shadow-sm">
        <div className="flex items-center gap-4">
          <div className="rounded-full bg-green-100 p-3">
            <UserCheck className="h-6 w-6 text-green-600" />
          </div>
          <div>
            <p className="text-sm font-medium text-gray-600">Alumnos Activos</p>
            <p className="text-2xl font-semibold text-gray-900">{activeStudents}</p>
          </div>
        </div>
      </div>

      <div className="rounded-lg bg-white p-6 shadow-sm">
        <div className="flex items-center gap-4">
          <div className="rounded-full bg-red-100 p-3">
            <UserX className="h-6 w-6 text-red-600" />
          </div>
          <div>
            <p className="text-sm font-medium text-gray-600">Alumnos Inactivos</p>
            <p className="text-2xl font-semibold text-gray-900">{inactiveStudents}</p>
          </div>
        </div>
      </div>

      <div className="rounded-lg bg-white p-6 shadow-sm">
        <div className="flex items-center gap-4">
          <div className="rounded-full bg-purple-100 p-3">
            <Calendar className="h-6 w-6 text-purple-600" />
          </div>
          <div>
            <p className="text-sm font-medium text-gray-600">Primera Matrícula</p>
            <p className="text-lg font-semibold text-gray-900">
              {earliestEnrollment ? formatDate(earliestEnrollment.toISOString()) : 'Sin matrículas'}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}