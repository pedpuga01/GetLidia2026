import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Plus } from 'lucide-react';
import { ExpenseList } from '@/components/finance/expenses/ExpenseList';
import { ExpenseStats } from '@/components/finance/expenses/ExpenseStats';
import { ExpenseFilters } from '@/components/finance/expenses/ExpenseFilters';
import { useFinanceStore } from '@/stores/useFinanceStore';
import { ExpenseCategory } from '@/types/finance';

export function ExpensesPage() {
  const navigate = useNavigate();
  const [category, setCategory] = useState<ExpenseCategory | 'all'>('all');
  const { recurringExpenses, oneTimeExpenses } = useFinanceStore();

  const filteredExpenses = [...recurringExpenses, ...oneTimeExpenses]
    .filter(expense => category === 'all' ? true : expense.category === category);

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-3xl font-bold text-gray-900">Gestión de Gastos</h1>
        <div className="flex gap-4">
          <button
            onClick={() => navigate('/finance/expenses/recurring/new')}
            className="inline-flex items-center px-4 py-2 border border-transparent shadow-sm text-sm font-medium rounded-md text-white bg-indigo-600 hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500"
          >
            <Plus className="-ml-1 mr-2 h-5 w-5" />
            Nuevo Gasto Recurrente
          </button>
          <button
            onClick={() => navigate('/finance/expenses/one-time/new')}
            className="inline-flex items-center px-4 py-2 border border-transparent shadow-sm text-sm font-medium rounded-md text-white bg-indigo-600 hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500"
          >
            <Plus className="-ml-1 mr-2 h-5 w-5" />
            Nuevo Gasto Único
          </button>
        </div>
      </div>

      <ExpenseStats recurringExpenses={recurringExpenses} oneTimeExpenses={oneTimeExpenses} />

      <div className="bg-white shadow rounded-lg">
        <div className="px-4 py-5 sm:p-6">
          <div className="flex justify-between items-center mb-4">
            <ExpenseFilters category={category} onCategoryChange={setCategory} />
          </div>
          <ExpenseList expenses={filteredExpenses} />
        </div>
      </div>
    </div>
  );
}