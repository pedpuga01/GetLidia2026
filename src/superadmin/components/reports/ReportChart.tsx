import React from 'react';
import { formatCurrency } from '@/shared/utils/currency';

type DataPoint = {
  date: string;
  revenue: number;
  academies: number;
  students: number;
};

type ReportChartProps = {
  data: DataPoint[];
};

export function ReportChart({ data }: ReportChartProps) {
  const maxValue = Math.max(...data.map(d => d.revenue));
  const chartHeight = 300;

  return (
    <div className="bg-white rounded-lg shadow-sm p-6">
      <h3 className="text-lg font-medium text-navy mb-6">Tendencia de Ingresos</h3>
      
      <div className="relative" style={{ height: `${chartHeight}px` }}>
        {/* Líneas de referencia */}
        {[0, 0.25, 0.5, 0.75, 1].map((percentage) => (
          <div
            key={percentage}
            className="absolute w-full border-t border-gray-200"
            style={{ bottom: `${percentage * chartHeight}px` }}
          >
            <span className="absolute -left-16 -top-2 text-xs text-gray">
              {formatCurrency(maxValue * (1 - percentage))}
            </span>
          </div>
        ))}

        {/* Gráfico */}
        <div className="absolute inset-0 flex items-end justify-between pl-20">
          {data.map((point, index) => (
            <div key={point.date} className="flex-1 flex flex-col items-center">
              {/* Líneas de conexión */}
              {index < data.length - 1 && (
                <svg className="absolute inset-0">
                  <line
                    x1={`${(index + 0.5) * (100 / data.length)}%`}
                    y1={`${(1 - point.revenue / maxValue) * 100}%`}
                    x2={`${(index + 1.5) * (100 / data.length)}%`}
                    y2={`${(1 - data[index + 1].revenue / maxValue) * 100}%`}
                    className="stroke-primary stroke-2"
                  />
                </svg>
              )}

              {/* Puntos de datos */}
              <div
                className="absolute w-3 h-3 rounded-full bg-primary cursor-pointer group"
                style={{
                  left: `${(index + 0.5) * (100 / data.length)}%`,
                  bottom: `${(point.revenue / maxValue) * 100}%`,
                }}
              >
                <div className="hidden group-hover:block absolute bottom-full left-1/2 -translate-x-1/2 mb-2 px-2 py-1 bg-navy text-white text-xs rounded whitespace-nowrap">
                  {formatCurrency(point.revenue)}
                </div>
              </div>

              {/* Etiquetas del eje X */}
              <div className="absolute bottom-0 left-1/2 -translate-x-1/2 text-xs text-gray">
                {new Date(point.date).toLocaleDateString('es-CL', { month: 'short' })}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}