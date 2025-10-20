import React from 'react';
import { formatCurrency } from '@/lib/formatters';

type ChartData = {
  month: string;
  income: number;
  expenses: {
    fixed: number;
    variable: number;
    total: number;
  };
  profit: number;
};

type FinancialChartProps = {
  data: ChartData[];
};

export function FinancialChart({ data }: FinancialChartProps) {
  const maxValue = Math.max(...data.flatMap(d => [d.income, d.expenses.total]));
  const chartHeight = 300;

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <h3 className="text-base font-medium text-gray-900">Ingresos vs Egresos</h3>
        <div className="flex items-center gap-4">
          <div className="flex items-center gap-2">
            <div className="w-3 h-3 rounded-full bg-green-500"></div>
            <span className="text-sm text-gray-600">Ingresos</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-3 h-3 rounded-full bg-red-500"></div>
            <span className="text-sm text-gray-600">Egresos</span>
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
            <span className="absolute -left-20 -top-2 text-xs text-gray-500 w-16 text-right">
              {formatCurrency(maxValue * (1 - percentage))}
            </span>
          </div>
        ))}

        {/* Gráfico */}
        <div className="absolute inset-0 flex items-end justify-between pl-20">
          {data.map((month, index) => (
            <div key={month.month} className="flex-1 flex flex-col items-center">
              {/* Líneas */}
              <div className="relative w-full h-full">
                {index < data.length - 1 && (
                  <>
                    <svg className="absolute inset-0 w-full h-full">
                      <line
                        x1="50%"
                        y1={`${(1 - month.income / maxValue) * 100}%`}
                        x2="150%"
                        y2={`${(1 - data[index + 1].income / maxValue) * 100}%`}
                        className="stroke-green-500 stroke-2"
                      />
                      <line
                        x1="50%"
                        y1={`${(1 - month.expenses.total / maxValue) * 100}%`}
                        x2="150%"
                        y2={`${(1 - data[index + 1].expenses.total / maxValue) * 100}%`}
                        className="stroke-red-500 stroke-2"
                      />
                    </svg>
                  </>
                )}
                
                {/* Puntos */}
                <div
                  className="absolute w-3 h-3 rounded-full bg-green-500 -ml-1.5 cursor-pointer group"
                  style={{
                    left: '50%',
                    bottom: `${(month.income / maxValue) * 100}%`,
                  }}
                >
                  <div className="hidden group-hover:block absolute bottom-full left-1/2 -translate-x-1/2 mb-2 px-2 py-1 bg-gray-900 text-white text-xs rounded whitespace-nowrap">
                    Ingresos: {formatCurrency(month.income)}
                  </div>
                </div>
                <div
                  className="absolute w-3 h-3 rounded-full bg-red-500 -ml-1.5 cursor-pointer group"
                  style={{
                    left: '50%',
                    bottom: `${(month.expenses.total / maxValue) * 100}%`,
                  }}
                >
                  <div className="hidden group-hover:block absolute bottom-full left-1/2 -translate-x-1/2 mb-2 px-2 py-1 bg-gray-900 text-white text-xs rounded whitespace-nowrap">
                    Egresos: {formatCurrency(month.expenses.total)}
                    <br />
                    <span className="text-gray-300">
                      Fijos: {formatCurrency(month.expenses.fixed)}
                      <br />
                      Variables: {formatCurrency(month.expenses.variable)}
                    </span>
                  </div>
                </div>
              </div>

              {/* Etiquetas del eje X */}
              <div className="mt-2 text-xs text-gray-600">{month.month}</div>
              <div className="mt-1 text-xs text-gray-500">
                {formatCurrency(month.income - month.expenses.total)}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}