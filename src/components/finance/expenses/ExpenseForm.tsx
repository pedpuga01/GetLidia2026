import React from 'react';
import { Input } from '@/components/ui/Input';
import { Button } from '@/components/ui/Button';
import { RecurringExpense, OneTimeExpense } from '@/types/finance';

type ExpenseFormProps = {
  type: 'recurring' | 'one-time';
  initialData?: RecurringExpense | OneTimeExpense;
  onSubmit: (data: any) => void;
  onCancel: () => void;
};

export function ExpenseForm({ type, initialData, onSubmit, onCancel }: ExpenseFormProps) {
  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const formData = new FormData(e.currentTarget);
    
    const expenseData = {
      description: formData.get('description'),
      category: formData.get('category'),
      amount: Number(formData.get('amount')),
      ...(type === 'recurring' ? {
        recurrence: formData.get('recurrence'),
        nextDueDate: formData.get('nextDueDate'),
      } : {
        paidDate: formData.get('paidDate'),
      }),
      notes: formData.get('notes'),
    };

    onSubmit(expenseData);
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
        <div className="sm:col-span-2">
          <Input
            label="Descripción"
            name="description"
            required
            defaultValue={initialData?.description}
            className="border-gray"
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-navy">Categoría</label>
          <select
            name="category"
            required
            defaultValue={initialData?.category}
            className="mt-1 block w-full rounded-md border-gray shadow-sm focus:border-primary focus:ring-primary sm:text-sm"
          >
            <option value="">Seleccione una categoría</option>
            <option value="salaries">Sueldos</option>
            <option value="rent">Arriendo</option>
            <option value="utilities">Servicios Básicos</option>
            <option value="supplies">Materiales</option>
            <option value="marketing">Marketing</option>
            <option value="other">Otros</option>
          </select>
        </div>

        <Input
          label="Monto"
          name="amount"
          type="number"
          required
          min="0"
          defaultValue={initialData?.amount}
          className="border-gray"
        />

        {type === 'recurring' ? (
          <>
            <div>
              <label className="block text-sm font-medium text-navy">Recurrencia</label>
              <select
                name="recurrence"
                required
                defaultValue={(initialData as RecurringExpense)?.recurrence}
                className="mt-1 block w-full rounded-md border-gray shadow-sm focus:border-primary focus:ring-primary sm:text-sm"
              >
                <option value="monthly">Mensual</option>
                <option value="bimonthly">Bimestral</option>
                <option value="quarterly">Trimestral</option>
                <option value="biannual">Semestral</option>
                <option value="annual">Anual</option>
              </select>
            </div>

            <Input
              label="Próximo Vencimiento"
              name="nextDueDate"
              type="date"
              required
              defaultValue={(initialData as RecurringExpense)?.nextDueDate?.split('T')[0]}
              className="border-gray"
            />
          </>
        ) : (
          <Input
            label="Fecha de Pago"
            name="paidDate"
            type="date"
            required
            defaultValue={(initialData as OneTimeExpense)?.paidDate?.split('T')[0]}
            className="border-gray"
          />
        )}

        <div className="sm:col-span-2">
          <Input
            label="Notas"
            name="notes"
            as="textarea"
            rows={3}
            defaultValue={initialData?.notes}
            className="border-gray"
          />
        </div>
      </div>

      <div className="flex justify-end gap-4">
        <Button
          type="button"
          variant="outline"
          onClick={onCancel}
        >
          Cancelar
        </Button>
        <Button type="submit">
          {initialData ? 'Actualizar Gasto' : 'Registrar Gasto'}
        </Button>
      </div>
    </form>
  );
}