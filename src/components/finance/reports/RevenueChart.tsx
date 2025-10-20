import React from 'react';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';
import { Payment, OtherIncome } from '@/types/finance';
import { formatCurrency } from '@/shared/utils/currency';

type RevenueChartProps = {
  payments: Payment[];
  otherIncomes: OtherIncome[];
  startDate: string;
  endDate: string;
};

export function RevenueChart({ payments, otherIncomes, startDate, endDate }: RevenueChartProps) {
  // Procesar datos para el gráfico
  const data = React.useMemo(() => {
    const start = new Date(startDate);
    const end = new Date(endDate);
    const months: Record<string, { month: string; payments: number; otherIncome: number; total: number }> = {};

    // Inicializar meses
    let current = new Date(start);
    while (current <= end) {
      const key = current.toISOString().slice(0, 7);
      months[key] = {
        month: new Intl.DateTimeFormat('es-CL', { month: 'short' }).format(current),
        payments: 0,
        otherIncome: 0,
        total: 0
      };
      current.setMonth(current.getMonth() + 1);
    }

    // Agregar pagos
    payments.forEach(payment => {
      const month = payment.createdAt.slice(0, 7);
      if (months[month]) {
        months[month].payments += payment.amount;
        months[month].total += payment.amount;
      }
    });

    // Agregar otros ingresos
    otherIncomes.forEach(income => {
      const month = income.date.slice(0, 7);
      if (months[month]) {
        months[month].otherIncome += income.amount;
        months[month].total += income.amount;
      }
    });

    return Object.values(months);
  }, [payments, otherIncomes, startDate, endDate]);

  return (
    <div className="h-96">
      <ResponsiveContainer width="100%" height="100%">
        <LineChart data={data}>
          <CartesianGrid strokeDasharray="3 3" />
          <XAxis dataKey="month" />
          <YAxis 
            tickFormatter={(value) => formatCurrency(value)}
          />
          <Tooltip 
            formatter={(value: number) => formatCurrency(value)}
            labelStyle={{ color: '#0B132D' }}
          />
          <Legend />
          <Line 
            type="monotone" 
            dataKey="payments" 
            name="Pagos de Cursos"
            stroke="#F00A28"
            strokeWidth={2}
            dot={{ r: 4 }}
            activeDot={{ r: 6 }}
          />
          <Line 
            type="monotone" 
            dataKey="otherIncome" 
            name="Otros Ingresos"
            stroke="#0B132D"
            strokeWidth={2}
            dot={{ r: 4 }}
            activeDot={{ r: 6 }}
          />
          <Line 
            type="monotone" 
            dataKey="total" 
            name="Total"
            stroke="#8D99AE"
            strokeWidth={2}
            dot={{ r: 4 }}
            activeDot={{ r: 6 }}
          />
        </LineChart>
      </ResponsiveContainer>
    </div>
  );
}