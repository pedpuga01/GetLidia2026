import React from 'react';
import { salesData } from '@/data/salesAnalysis';
import { formatCurrency } from '@/lib/formatters';

export function SalesAnalysisChart() {
  const currentYear = '2024';
  const data = salesData[currentYear];
  
  // Encontrar el valor máximo para escalar el gráfico
  const maxStudents = Math.max(...data.map(d => d.students));
  const maxCourses = Math.max(...data.map(d => d.courses));
  const chartHeight = 300;

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <h3 className="text-lg font-medium text-gray-900">Análisis de Ventas y Matrículas</h3>
        <div className="flex items-center gap-4">
          <div className="flex items-center gap-2">
            <div className="w-3 h-3 rounded-full bg-blue-500"></div>
            <span className="text-sm text-gray-600">Cursos</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-3 h-3 rounded-full bg-green-500"></div>
            <span className="text-sm text-gray-600">Alumnos</span>
          </div>
        </div>
      </div>

      <div className="relative" style={{ height: `${chartHeight}px` }}>
        {/* Líneas de referencia horizontales */}
        {[0, 0.25, 0.5, 0.75, 1].map((percentage) => (
          <div
            key={percentage}
            className="absolute w-full border-t border-gray-200"
            style={{ bottom: `${percentage * chartHeight}px` }}
          >
            <span className="absolute -left-16 -top-2 text-xs text-gray-500">
              {Math.round(maxStudents * (1 - percentage))}
            </span>
          </div>
        ))}

        {/* Gráfico */}
        <div className="absolute inset-0 flex items-end justify-between pl-16">
          {data.map((month, index) => (
            <div key={month.month} className="flex-1 flex flex-col items-center">
              {/* Líneas */}
              <div className="relative w-full h-full">
                {index < data.length - 1 && (
                  <>
                    <svg className="absolute inset-0 w-full h-full">
                      <line
                        x1="50%"
                        y1={`${(1 - month.courses / maxCourses) * 100}%`}
                        x2="150%"
                        y2={`${(1 - data[index + 1].courses / maxCourses) * 100}%`}
                        className="stroke-blue-500 stroke-2"
                      />
                      <line
                        x1="50%"
                        y1={`${(1 - month.students / maxStudents) * 100}%`}
                        x2="150%"
                        y2={`${(1 - data[index + 1].students / maxStudents) * 100}%`}
                        className="stroke-green-500 stroke-2"
                      />
                    </svg>
                  </>
                )}
                
                {/* Puntos */}
                <div
                  className="absolute w-3 h-3 rounded-full bg-blue-500 -ml-1.5 cursor-pointer group"
                  style={{
                    left: '50%',
                    bottom: `${(month.courses / maxCourses) * 100}%`,
                  }}
                >
                  <div className="hidden group-hover:block absolute bottom-full left-1/2 -translate-x-1/2 mb-2 px-2 py-1 bg-gray-900 text-white text-xs rounded whitespace-nowrap">
                    {month.courses} cursos
                  </div>
                </div>
                <div
                  className="absolute w-3 h-3 rounded-full bg-green-500 -ml-1.5 cursor-pointer group"
                  style={{
                    left: '50%',
                    bottom: `${(month.students / maxStudents) * 100}%`,
                  }}
                >
                  <div className="hidden group-hover:block absolute bottom-full left-1/2 -translate-x-1/2 mb-2 px-2 py-1 bg-gray-900 text-white text-xs rounded whitespace-nowrap">
                    {month.students} alumnos
                  </div>
                </div>
              </div>

              {/* Etiquetas del eje X */}
              <div className="mt-2 text-xs text-gray-600">{month.month}</div>
              <div className="mt-1 text-xs text-gray-500">{formatCurrency(month.revenue)}</div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}