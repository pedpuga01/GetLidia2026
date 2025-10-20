import React from 'react';
import { DollarSign, TrendingUp } from 'lucide-react';
import { formatCurrency } from '@/shared/utils/currency';

const monthlyData = [
  { month: 'Ene', revenue: 3750000, expenses: 2500000 },
  { month: 'Feb', revenue: 4125000, expenses: 2750000 },
  { month: 'Mar', revenue: 4500000, expenses: 3000000 },
  { month: 'Abr', revenue: 4875000, expenses: 3250000 },
  { month: 'May', revenue: 5250000, expenses: 3500000 },
  { month: 'Jun', revenue: 5625000, expenses: 3750000 },
];

export function RevenueAnalysis() {
  const currentMonth = monthlyData[monthlyData.length - 1];
  const previousMonth = monthlyData[monthlyData.length - 2];
  const revenueGrowth = ((currentMonth.revenue - previousMonth.revenue) / previousMonth.revenue) * 100;

  return (
    <div className="bg-white rounded-lg shadow-sm p-6">
      <div className="flex items-center justify-between mb-6">
        <h3 className="text-lg font-medium text-navy">Análisis de Ingresos</h3>
        <div className="flex items-center gap-2">
          <DollarSign className="h-5 w-5 text-primary" />
          <span className="text-sm font-medium text-gray">Mensual</span>
        </div>
      </div>

      <div className="grid grid-cols-2 gap-4 mb-6">
        <div>
          <p className="text-sm text-gray">Ingresos del Mes</p>
          <p className="text-2xl font-semibold text-navy">{formatCurrency(currentMonth.revenue)}</p>
          <div className="flex items-center gap-1 mt-1">
            <TrendingUp className="h-4 w-4 text-green-500" />
            <span className="text-sm text-green-600">+{revenueGrowth.toFixed(1)}%</span>
          </div>
        </div>
        <div>
          <p className="text-sm text-gray">Margen Operativo</p>
          <p className="text-2xl font-semibold text-navy">
            {((currentMonth.revenue - currentMonth.expenses) / currentMonth.revenue * 100).toFixed(1)}%
          </p>
        </div>
      </div>

      <div className="relative h-64">
        {monthlyData.map((data, index) => (
          <div
            key={data.month}
            className="absolute bottom-0 flex gap-2"
            style={{
              left: `${(index / (monthlyData.length - 1)) * 100}%`,
              transform: 'translateX(-50%)',
            }}
          >
            <div
              className="w-4 bg-primary rounded-t"
              style={{
                height: `${(data.revenue / monthlyData[monthlyData.length - 1].revenue) * 200}px`,
              }}
            />
            <div
              className="w-4 bg-navy rounded-t opacity-50"
              style={{
                height: `${(data.expenses / monthlyData[monthlyData.length - 1].revenue) * 200}px`,
              }}
            />
          </div>
        ))}
      </div>

      <div className="flex justify-between mt-4">
        {monthlyData.map((data) => (
          <div key={data.month} className="text-xs text-gray">{data.month}</div>
        ))}
      </div>
    </div>
  );
}