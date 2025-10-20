import React, { useState } from 'react';
import { Plus } from 'lucide-react';
import { ExpenseList } from '@/components/finance/expenses/ExpenseList';
import { ExpenseStats } from '@/components/finance/expenses/ExpenseStats';
import { ExpenseFilters } from '@/components/finance/expenses/ExpenseFilters';
import { ExpenseForm } from '@/components/finance/expenses/ExpenseForm';
import { Modal } from '@/components/ui/Modal/Modal';
import { useFinanceStore } from '@/stores/useFinanceStore';
import { Button } from '@/components/ui/Button';
import { useToast } from '@/shared/hooks/useToast';
import { ExpenseCategory, RecurringExpense, OneTimeExpense } from '@/types/finance';

export function ExpensesPage() {
  const [showForm, setShowForm] = useState(false);
  const [editingExpense, setEditingExpense] = useState<RecurringExpense | OneTimeExpense | null>(null);
  const [expenseType, setExpenseType] = useState<'recurring' | 'one-time'>('recurring');
  const [category, setCategory] = useState<ExpenseCategory | 'all'>('all');
  
  const { recurringExpenses, oneTimeExpenses, addRecurringExpense, addOneTimeExpense, updateRecurringExpense, updateOneTimeExpense, deleteExpense } = useFinanceStore();
  const toast = useToast();

  const allExpenses = [...recurringExpenses, ...oneTimeExpenses];
  const filteredExpenses = category === 'all' 
    ? allExpenses 
    : allExpenses.filter(expense => expense.category === category);

  const handleSubmit = async (data: any) => {
    try {
      if (editingExpense) {
        if ('recurrence' in editingExpense) {
          await updateRecurringExpense(editingExpense.id, data);
        } else {
          await updateOneTimeExpense(editingExpense.id, data);
        }
        toast.success({
          title: 'Gasto actualizado',
          message: 'El gasto se ha actualizado correctamente'
        });
      } else {
        if (expenseType === 'recurring') {
          await addRecurringExpense(data);
        } else {
          await addOneTimeExpense(data);
        }
        toast.success({
          title: 'Gasto registrado',
          message: 'El gasto se ha registrado correctamente'
        });
      }
      setShowForm(false);
      setEditingExpense(null);
    } catch (error) {
      toast.error({
        title: 'Error',
        message: (error as Error).message
      });
    }
  };

  const handleDelete = async (expense: RecurringExpense | OneTimeExpense) => {
    if (window.confirm('¿Está seguro de eliminar este gasto?')) {
      try {
        await deleteExpense(expense.id);
        toast.success({
          title: 'Gasto eliminado',
          message: 'El gasto se ha eliminado correctamente'
        });
      } catch (error) {
        toast.error({
          title: 'Error',
          message: 'No se pudo eliminar el gasto'
        });
      }
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-3xl font-bold text-navy">Gestión de Gastos</h1>
        <div className="flex gap-4">
          <Button
            onClick={() => {
              setExpenseType('recurring');
              setEditingExpense(null);
              setShowForm(true);
            }}
            icon={Plus}
          >
            Gasto Recurrente
          </Button>
          <Button
            onClick={() => {
              setExpenseType('one-time');
              setEditingExpense(null);
              setShowForm(true);
            }}
            icon={Plus}
          >
            Gasto Único
          </Button>
        </div>
      </div>

      <ExpenseStats
        recurringExpenses={recurringExpenses}
        oneTimeExpenses={oneTimeExpenses}
      />

      <div className="bg-white shadow-sm rounded-lg">
        <div className="p-6">
          <ExpenseFilters
            category={category}
            onCategoryChange={setCategory}
          />

          <div className="mt-6">
            <ExpenseList
              expenses={filteredExpenses}
              onEdit={(expense) => {
                setEditingExpense(expense);
                setExpenseType('recurrence' in expense ? 'recurring' : 'one-time');
                setShowForm(true);
              }}
              onDelete={handleDelete}
            />
          </div>
        </div>
      </div>

      <Modal
        isOpen={showForm}
        onClose={() => {
          setShowForm(false);
          setEditingExpense(null);
        }}
      >
        <Modal.Header>
          {editingExpense 
            ? 'Editar Gasto' 
            : expenseType === 'recurring' 
              ? 'Nuevo Gasto Recurrente'
              : 'Nuevo Gasto Único'
          }
        </Modal.Header>
        <Modal.Body>
          <ExpenseForm
            type={expenseType}
            initialData={editingExpense}
            onSubmit={handleSubmit}
            onCancel={() => {
              setShowForm(false);
              setEditingExpense(null);
            }}
          />
        </Modal.Body>
      </Modal>
    </div>
  );
}