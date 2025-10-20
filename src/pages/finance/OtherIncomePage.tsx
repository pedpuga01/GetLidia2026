import React, { useState } from 'react';
import { Plus } from 'lucide-react';
import { OtherIncomeList } from '@/components/finance/income/OtherIncomeList';
import { OtherIncomeForm } from '@/components/finance/income/OtherIncomeForm';
import { useFinanceStore } from '@/stores/useFinanceStore';
import { OtherIncome } from '@/types/finance';

export function OtherIncomePage() {
  const [showForm, setShowForm] = useState(false);
  const [editingIncome, setEditingIncome] = useState<OtherIncome | undefined>();
  const { otherIncomes, addOtherIncome, updateOtherIncome, deleteOtherIncome } = useFinanceStore();

  const handleSubmit = async (data: Omit<OtherIncome, 'id' | 'createdAt' | 'updatedAt'>) => {
    if (editingIncome) {
      await updateOtherIncome(editingIncome.id, data);
    } else {
      await addOtherIncome(data);
    }
    setShowForm(false);
    setEditingIncome(undefined);
  };

  const handleEdit = (income: OtherIncome) => {
    setEditingIncome(income);
    setShowForm(true);
  };

  const handleDelete = async (income: OtherIncome) => {
    if (window.confirm('¿Está seguro de eliminar este ingreso?')) {
      await deleteOtherIncome(income.id);
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-3xl font-bold text-gray-900">Otros Ingresos</h1>
        <button
          onClick={() => {
            setEditingIncome(undefined);
            setShowForm(true);
          }}
          className="inline-flex items-center px-4 py-2 border border-transparent shadow-sm text-sm font-medium rounded-md text-white bg-indigo-600 hover:bg-indigo-700"
        >
          <Plus className="-ml-1 mr-2 h-5 w-5" />
          Nuevo Ingreso
        </button>
      </div>

      {showForm ? (
        <div className="bg-white shadow sm:rounded-lg p-6">
          <OtherIncomeForm
            income={editingIncome}
            onSubmit={handleSubmit}
            onCancel={() => {
              setShowForm(false);
              setEditingIncome(undefined);
            }}
          />
        </div>
      ) : (
        <div className="bg-white shadow sm:rounded-lg">
          <div className="px-4 py-5 sm:p-6">
            <OtherIncomeList
              incomes={otherIncomes}
              onView={() => {}}
              onEdit={handleEdit}
              onDelete={handleDelete}
            />
          </div>
        </div>
      )}
    </div>
  );
}