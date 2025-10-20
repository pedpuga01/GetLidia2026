import React from 'react';
import { Users, UserCheck, UserX, GraduationCap } from 'lucide-react';
import { NewStudentsStats } from './NewStudentsStats';

export function StudentStats() {
  // Estos datos vendrían de tu store
  const stats = {
    totalStudents: 150,
    activeStudents: 120,
    inactiveStudents: 30,
    graduatedLastMonth: 15,
  };

  return (
    <div className="space-y-6">
      <h2 className="text-lg font-medium text-gray-900">Estadísticas de Alumnos</h2>

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <div className="bg-white rounded-lg shadow p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600">Total Alumnos</p>
              <p className="mt-1 text-2xl font-semibold text-gray-900">
                {stats.totalStudents}
              </p>
            </div>
            <div className="rounded-full bg-blue-100 p-3">
              <Users className="h-6 w-6 text-blue-600" />
            </div>
          </div>
        </div>

        <div className="bg-white rounded-lg shadow p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600">Alumnos Activos</p>
              <p className="mt-1 text-2xl font-semibold text-gray-900">
                {stats.activeStudents}
              </p>
            </div>
            <div className="rounded-full bg-green-100 p-3">
              <UserCheck className="h-6 w-6 text-green-600" />
            </div>
          </div>
        </div>

        <div className="bg-white rounded-lg shadow p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600">Alumnos Inactivos</p>
              <p className="mt-1 text-2xl font-semibold text-gray-900">
                {stats.inactiveStudents}
              </p>
            </div>
            <div className="rounded-full bg-red-100 p-3">
              <UserX className="h-6 w-6 text-red-600" />
            </div>
          </div>
        </div>

        <NewStudentsStats />
      </div>
    </div>
  );
}