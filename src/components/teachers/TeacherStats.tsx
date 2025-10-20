import React from 'react';
import { Users, UserCheck, Briefcase, CreditCard } from 'lucide-react';
import { Teacher } from '@/types/teacher';
import { formatCurrency } from '@/lib/formatters';

type TeacherStatsProps = {
  teachers: Teacher[];
};

export function TeacherStats({ teachers }: TeacherStatsProps) {
  const activeTeachers = teachers.filter(t => t.status === 'active').length;
  const averageRate = teachers.length > 0
    ? teachers.reduce((sum, t) => sum + t.hourlyRate, 0) / teachers.length
    : 0;
  const totalSpecialties = new Set(
    teachers.flatMap(t => t.specialties)
  ).size;

  return (
    <div className="grid gap-4 sm:grid-cols-4">
      <div className="rounded-lg bg-white p-6 shadow-sm">
        <div className="flex items-center gap-4">
          <div className="rounded-full bg-blue-100 p-3">
            <Users className="h-6 w-6 text-blue-600" />
          </div>
          <div>
            <p className="text-sm font-medium text-gray-600">Total Profesores</p>
            <p className="text-2xl font-semibold text-gray-900">{teachers.length}</p>
          </div>
        </div>
      </div>

      <div className="rounded-lg bg-white p-6 shadow-sm">
        <div className="flex items-center gap-4">
          <div className="rounded-full bg-green-100 p-3">
            <UserCheck className="h-6 w-6 text-green-600" />
          </div>
          <div>
            <p className="text-sm font-medium text-gray-600">Profesores Activos</p>
            <p className="text-2xl font-semibold text-gray-900">{activeTeachers}</p>
          </div>
        </div>
      </div>

      <div className="rounded-lg bg-white p-6 shadow-sm">
        <div className="flex items-center gap-4">
          <div className="rounded-full bg-purple-100 p-3">
            <Briefcase className="h-6 w-6 text-purple-600" />
          </div>
          <div>
            <p className="text-sm font-medium text-gray-600">Especialidades</p>
            <p className="text-2xl font-semibold text-gray-900">{totalSpecialties}</p>
          </div>
        </div>
      </div>

      <div className="rounded-lg bg-white p-6 shadow-sm">
        <div className="flex items-center gap-4">
          <div className="rounded-full bg-yellow-100 p-3">
            <CreditCard className="h-6 w-6 text-yellow-600" />
          </div>
          <div>
            <p className="text-sm font-medium text-gray-600">Valor Hora Promedio</p>
            <p className="text-lg font-semibold text-gray-900">
              {formatCurrency(averageRate)}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}