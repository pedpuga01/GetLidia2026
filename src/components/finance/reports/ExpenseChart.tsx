import React from 'react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';
import { RecurringExpense, OneTimeExpense } from '@/types/finance';
import { formatCurrency } from '@/shared/utils/currency';

type ExpenseChartProps = {
  recurringExpenses: RecurringExpense[];
  oneTimeExpenses: OneTimeExpense[];
  startDate: string;
  endDate: string;
};

export function ExpenseChart({ recurringExpenses, oneTimeExpenses, startDate, endDate }: ExpenseChartProps) {
  // Procesar datos para el gráfico
  const data = React.useMemo(() => {
    const categories = {
      salaries: { name: 'Sueldos', recurring: 0, oneTime: 0 },
      rent: { name: 'Arriendo', recurring: 0, oneTime: 0 },
      utilities: { name: 'Servicios Básicos', recurring: 0, oneTime: 0 },
      supplies: { name: 'Materiales', recurring: 0, oneTime: 0 },
      marketing: { name: 'Marketing', recurring: 0, oneTime: 0 },
      other: { name: 'Otros', recurring: 0, oneTime: 0 },
    };

    // Sumar gastos recurrentes
    recurringExpenses.forEach(expense => {
      categories[expense.category].recurring += expense.amount;
    });

    // Sumar gastos únicos
    oneTimeExpenses.forEach(expense => {
      categories[expense.category].oneTime += expense.amount;
    });

    return Object.entries(categories).map(([key, value]) => ({
      category: value.name,
      recurring: value.recurring,
      oneTime: value.oneTime,
      total: value.recurring + value.oneTime,
    }));
  }, [recurringExpenses, oneTimeExpenses]);

  return (
    <div className="h-96">
      <ResponsiveContainer width="100%" height="100%">
        <BarChart data={data}>
          <CartesianGrid strokeDasharray="3 3" />
          <XAxis dataKey="category" />
          <YAxis tickFormatter={(value) => formatCurrency(value)} />
          <Tooltip 
            formatter={(value: number) => formatCurrency(value)}
            labelStyle={{ color: '#0B132D' }}
          />
          <Legend />
          <Bar 
            dataKey="recurring" 
            name="Gastos Recurrentes" 
            fill="#F00A28" 
            stackId="a"
          />
          <Bar 
            dataKey="oneTime" 
            name="Gastos Únicos" 
            fill="#0B132D" 
            stackId="a"
          />
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
}