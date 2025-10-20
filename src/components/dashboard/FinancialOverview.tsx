import React, { useState } from 'react';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';
import { DollarSign, TrendingUp, TrendingDown } from 'lucide-react';
import { formatCurrency } from '@/lib/formatters';
import { monthlyFinancialData } from '@/data/mockFinancialData';
import { PaymentStatusCard } from './PaymentStatusCard';

type TimeRange = '30' | '60' | '90' | '180' | '365';

export function FinancialOverview() {
  const [timeRange, setTimeRange] = useState<TimeRange>('180');
  const currentMonth = monthlyFinancialData[monthlyFinancialData.length - 1];
  const previousMonth = monthlyFinancialData[monthlyFinancialData.length - 2];

  const incomeChange = ((currentMonth.income - previousMonth.income) / previousMonth.income) * 100;
  const profitChange = ((currentMonth.profit - previousMonth.profit) / previousMonth.profit) * 100;

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h2 className="text-lg font-medium text-navy">Resumen Financiero</h2>
        <select
          value={timeRange}
          onChange={(e) => setTimeRange(e.target.value as TimeRange)}
          className="rounded-md border-gray shadow-sm focus:border-primary focus:ring-primary sm:text-sm"
        >
          <option value="30">Últimos 30 días</option>
          <option value="60">Últimos 60 días</option>
          <option value="90">Últimos 90 días</option>
          <option value="180">Últimos 6 meses</option>
          <option value="365">Último año</option>
        </select>
      </div>

      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
        <div className="bg-white rounded-lg shadow-sm p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray">Ingresos del Mes</p>
              <p className="mt-2 text-2xl font-semibold text-navy">
                {formatCurrency(currentMonth.income)}
              </p>
              <div className="mt-2 flex items-center">
                <span className={`text-sm ${incomeChange >= 0 ? 'text-green-600' : 'text-red-600'}`}>
                  {incomeChange >= 0 ? '↑' : '↓'} {Math.abs(incomeChange).toFixed(1)}%
                </span>
                <span className="ml-1 text-xs text-gray">vs mes anterior</span>
              </div>
            </div>
            <div className={`rounded-full p-3 ${
              incomeChange >= 0 ? 'bg-green-100' : 'bg-red-100'
            }`}>
              {incomeChange >= 0 ? (
                <TrendingUp className={`h-6 w-6 ${
                  incomeChange >= 0 ? 'text-green-600' : 'text-red-600'
                }`} />
              ) : (
                <TrendingDown className="h-6 w-6 text-red-600" />
              )}
            </div>
          </div>
        </div>

        <div className="bg-white rounded-lg shadow-sm p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray">Gastos del Mes</p>
              <p className="mt-2 text-2xl font-semibold text-navy">
                {formatCurrency(currentMonth.expenses.total)}
              </p>
              <div className="mt-2 flex flex-col">
                <span className="text-xs text-gray">
                  Fijos: {formatCurrency(currentMonth.expenses.fixed)}
                </span>
                <span className="text-xs text-gray">
                  Variables: {formatCurrency(currentMonth.expenses.variable)}
                </span>
              </div>
            </div>
            <div className="rounded-full bg-orange-100 p-3">
              <DollarSign className="h-6 w-6 text-orange-600" />
            </div>
          </div>
        </div>

        <div className="bg-white rounded-lg shadow-sm p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray">Utilidad del Mes</p>
              <p className="mt-2 text-2xl font-semibold text-navy">
                {formatCurrency(currentMonth.profit)}
              </p>
              <div className="mt-2 flex items-center">
                <span className={`text-sm ${profitChange >= 0 ? 'text-green-600' : 'text-red-600'}`}>
                  {profitChange >= 0 ? '↑' : '↓'} {Math.abs(profitChange).toFixed(1)}%
                </span>
                <span className="ml-1 text-xs text-gray">vs mes anterior</span>
              </div>
            </div>
            <div className={`rounded-full p-3 ${
              profitChange >= 0 ? 'bg-green-100' : 'bg-red-100'
            }`}>
              {profitChange >= 0 ? (
                <TrendingUp className="h-6 w-6 text-green-600" />
              ) : (
                <TrendingDown className="h-6 w-6 text-red-600" />
              )}
            </div>
          </div>
        </div>

        <PaymentStatusCard />
      </div>

      <div className="bg-white rounded-lg shadow-sm p-6">
        <h3 className="text-lg font-medium text-navy mb-6">Ingresos vs Gastos</h3>
        <div className="h-80">
          <ResponsiveContainer width="100%" height="100%">
            <LineChart data={monthlyFinancialData}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="month" />
              <YAxis />
              <Tooltip 
                formatter={(value: number) => formatCurrency(value)}
                labelStyle={{ color: '#0B132D' }}
              />
              <Legend />
              <Line 
                type="monotone" 
                dataKey="income" 
                name="Ingresos"
                stroke="#F00A28"
                strokeWidth={2}
                dot={{ r: 4 }}
                activeDot={{ r: 6 }}
              />
              <Line 
                type="monotone" 
                dataKey="expenses.total" 
                name="Gastos"
                stroke="#0B132D"
                strokeWidth={2}
                dot={{ r: 4 }}
                activeDot={{ r: 6 }}
              />
            </LineChart>
          </ResponsiveContainer>
        </div>
      </div>
    </div>
  );
}