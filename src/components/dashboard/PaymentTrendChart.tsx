import React from 'react';
import { formatCurrency } from '@/lib/formatters';

type MonthlyTrend = {
  month: string;
  overduePercentage: number;
  overdueAmount: number;
};

const monthlyTrends: MonthlyTrend[] = [
  { month: 'Oct', overduePercentage: 12, overdueAmount: 1200000 },
  { month: 'Nov', overduePercentage: 10, overdueAmount: 1000000 },
  { month: 'Dic', overduePercentage: 15, overdueAmount: 1500000 },
  { month: 'Ene', overduePercentage: 13, overdueAmount: 1300000 },
  { month: 'Feb', overduePercentage: 11, overdueAmount: 1100000 },
  { month: 'Mar', overduePercentage: 9, overdueAmount: 900000 },
];

export function PaymentTrendChart() {
  const maxPercentage = Math.max(...monthlyTrends.map(t => t.overduePercentage));

  return (
    <div className="bg-white rounded-lg shadow p-6">
      <h3 className="text-lg font-medium text-gray-900 mb-4">Tendencia de Morosidad</h3>
      
      <div className="relative h-64">
        <div className="absolute inset-0 flex items-end">
          {monthlyTrends.map((trend, index) => (
            <div
              key={trend.month}
              className="flex-1 flex flex-col items-center justify-end"
            >
              <div className="text-xs text-gray-500 mb-1">
                {trend.overduePercentage}%
              </div>
              <div
                className="w-8 bg-red-500 rounded-t"
                style={{
                  height: `${(trend.overduePercentage / maxPercentage) * 100}%`,
                  opacity: 0.7 + (index / monthlyTrends.length) * 0.3,
                }}
              />
              <div className="text-xs text-gray-600 mt-2">{trend.month}</div>
              <div className="text-xs text-gray-500 mt-1">
                {formatCurrency(trend.overdueAmount)}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}