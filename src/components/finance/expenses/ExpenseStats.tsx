import React from 'react';
import { Receipt, Clock, Calendar, TrendingUp } from 'lucide-react';
import { RecurringExpense, OneTimeExpense } from '@/types/finance';
import { formatCurrency } from '@/lib/formatters';

type ExpenseStatsProps = {
  recurringExpenses: RecurringExpense[];
  oneTimeExpenses: OneTimeExpense[];
};

export function ExpenseStats({ recurringExpenses, oneTimeExpenses }: ExpenseStatsProps) {
  const totalRecurring = recurringExpenses.reduce((sum, e) => sum + e.amount, 0);
  const totalOneTime = oneTimeExpenses.reduce((sum, e) => sum + e.amount, 0);
  
  const monthlyRecurring = recurringExpenses
    .filter(e => e.recurrence === 'monthly')
    .reduce((sum, e) => sum + e.amount, 0);

  const upcomingExpenses = recurringExpenses
    .filter(e => {
      const dueDate = new Date(e.nextDueDate);
      const now = new Date();
      const inSevenDays = new Date();
      inSevenDays.setDate(inSevenDays.getDate() + 7);
      return dueDate >= now && dueDate <= inSevenDays;
    })
    .reduce((sum, e) => sum + e.amount, 0);

  return (
    <div className="grid gap-4 sm:grid-cols-4">
      <div className="rounded-lg bg-white p-6 shadow-sm">
        <div className="flex items-center gap-4">
          <div className="rounded-full bg-blue-100 p-3">
            <Receipt className="h-6 w-6 text-blue-600" />
          </div>
          <div>
            <p className="text-sm font-medium text-gray-600">Total Gastos</p>
            <p className="text-2xl font-semibold text-gray-900">
              {formatCurrency(totalRecurring + totalOneTime)}
            </p>
          </div>
        </div>
      </div>

      <div className="rounded-lg bg-white p-6 shadow-sm">
        <div className="flex items-center gap-4">
          <div className="rounded-full bg-green-100 p-3">
            <Clock className="h-6 w-6 text-green-600" />
          </div>
          <div>
            <p className="text-sm font-medium text-gray-600">Gastos Mensuales</p>
            <p className="text-2xl font-semibold text-gray-900">
              {formatCurrency(monthlyRecurring)}
            </p>
          </div>
        </div>
      </div>

      <div className="rounded-lg bg-white p-6 shadow-sm">
        <div className="flex items-center gap-4">
          <div className="rounded-full bg-yellow-100 p-3">
            <Calendar className="h-6 w-6 text-yellow-600" />
          </div>
          <div>
            <p className="text-sm font-medium text-gray-600">Próximos 7 días</p>
            <p className="text-2xl font-semibold text-gray-900">
              {formatCurrency(upcomingExpenses)}
            </p>
          </div>
        </div>
      </div>

      <div className="rounded-lg bg-white p-6 shadow-sm">
        <div className="flex items-center gap-4">
          <div className="rounded-full bg-purple-100 p-3">
            <TrendingUp className="h-6 w-6 text-purple-600" />
          </div>
          <div>
            <p className="text-sm font-medium text-gray-600">Gastos Únicos</p>
            <p className="text-2xl font-semibold text-gray-900">
              {formatCurrency(totalOneTime)}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}