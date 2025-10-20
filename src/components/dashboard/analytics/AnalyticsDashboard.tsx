import React from 'react';
import { TrendingUp, Users, DollarSign, Calendar } from 'lucide-react';
import { EnrollmentTrends } from './EnrollmentTrends';
import { RevenueAnalysis } from './RevenueAnalysis';
import { CoursePerformance } from './CoursePerformance';
import { StudentRetention } from './StudentRetention';

export function AnalyticsDashboard() {
  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-bold text-navy">Análisis y Métricas</h2>
        <p className="mt-1 text-sm text-gray">
          Análisis detallado del rendimiento de la academia
        </p>
      </div>

      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
        <div className="bg-white rounded-lg shadow-sm p-6">
          <div className="flex items-center gap-4">
            <div className="rounded-full bg-light p-3">
              <TrendingUp className="h-6 w-6 text-primary" />
            </div>
            <div>
              <p className="text-sm font-medium text-gray">Tasa de Conversión</p>
              <p className="text-2xl font-semibold text-navy">68%</p>
              <p className="text-sm text-green-600">↑ 12% vs mes anterior</p>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-lg shadow-sm p-6">
          <div className="flex items-center gap-4">
            <div className="rounded-full bg-light p-3">
              <Users className="h-6 w-6 text-primary" />
            </div>
            <div>
              <p className="text-sm font-medium text-gray">Retención</p>
              <p className="text-2xl font-semibold text-navy">92%</p>
              <p className="text-sm text-green-600">↑ 3% vs mes anterior</p>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-lg shadow-sm p-6">
          <div className="flex items-center gap-4">
            <div className="rounded-full bg-light p-3">
              <DollarSign className="h-6 w-6 text-primary" />
            </div>
            <div>
              <p className="text-sm font-medium text-gray">Ingreso por Alumno</p>
              <p className="text-2xl font-semibold text-navy">$85.000</p>
              <p className="text-sm text-green-600">↑ 5% vs mes anterior</p>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-lg shadow-sm p-6">
          <div className="flex items-center gap-4">
            <div className="rounded-full bg-light p-3">
              <Calendar className="h-6 w-6 text-primary" />
            </div>
            <div>
              <p className="text-sm font-medium text-gray">Ocupación</p>
              <p className="text-2xl font-semibold text-navy">78%</p>
              <p className="text-sm text-green-600">↑ 8% vs mes anterior</p>
            </div>
          </div>
        </div>
      </div>

      <div className="grid gap-6 lg:grid-cols-2">
        <EnrollmentTrends />
        <RevenueAnalysis />
      </div>

      <div className="grid gap-6 lg:grid-cols-2">
        <CoursePerformance />
        <StudentRetention />
      </div>
    </div>
  );
}