import React from 'react';
import { UserPlus, TrendingUp, TrendingDown } from 'lucide-react';

type MonthlyStats = {
  month: string;
  count: number;
  trend: number; // porcentaje de cambio respecto al mes anterior
};

// Estos datos vendrían de tu store
const monthlyStats: MonthlyStats[] = [
  { month: 'Marzo', count: 25, trend: 15 },
  { month: 'Febrero', count: 22, trend: -5 },
  { month: 'Enero', count: 23, trend: 10 },
];

export function NewStudentsStats() {
  const currentMonth = monthlyStats[0];
  const previousMonth = monthlyStats[1];
  const percentageChange = ((currentMonth.count - previousMonth.count) / previousMonth.count) * 100;

  return (
    <div className="bg-white rounded-lg shadow p-6">
      <div className="flex items-center justify-between">
        <div>
          <div className="flex items-center gap-2">
            <p className="text-sm font-medium text-gray-600">Nuevos Alumnos</p>
            <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${
              percentageChange >= 0 ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800'
            }`}>
              {percentageChange >= 0 ? (
                <TrendingUp className="mr-1 h-3 w-3" />
              ) : (
                <TrendingDown className="mr-1 h-3 w-3" />
              )}
              {Math.abs(percentageChange).toFixed(1)}%
            </span>
          </div>
          <p className="mt-1 text-2xl font-semibold text-gray-900">
            {currentMonth.count}
          </p>
        </div>
        <div className="rounded-full bg-indigo-100 p-3">
          <UserPlus className="h-6 w-6 text-indigo-600" />
        </div>
      </div>

      <div className="mt-4">
        <div className="flex items-center justify-between text-sm text-gray-600">
          <span>Últimos 3 meses</span>
        </div>
        <div className="mt-2 grid grid-cols-3 gap-2">
          {monthlyStats.map((stat) => (
            <div key={stat.month} className="text-center">
              <div className="text-xs font-medium text-gray-500">{stat.month}</div>
              <div className="mt-1 text-sm font-semibold text-gray-900">{stat.count}</div>
              <div className={`text-xs ${
                stat.trend >= 0 ? 'text-green-600' : 'text-red-600'
              }`}>
                {stat.trend >= 0 ? '+' : ''}{stat.trend}%
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}