import React from 'react';
import { Input } from '@/shared/components/ui/Input';
import { Button } from '@/shared/components/ui/Button';

type DiscountFormProps = {
  onSubmit: (data: {
    amount: number;
    isPercentage: boolean;
    reason: string;
    startDate: string;
    endDate?: string;
  }) => void;
  onCancel: () => void;
};

export function DiscountForm({ onSubmit, onCancel }: DiscountFormProps) {
  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const formData = new FormData(e.currentTarget);
    
    onSubmit({
      amount: Number(formData.get('amount')),
      isPercentage: formData.get('type') === 'percentage',
      reason: formData.get('reason') as string,
      startDate: formData.get('startDate') as string,
      endDate: formData.get('endDate') as string || undefined,
    });
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
        <div>
          <Input
            label="Monto"
            name="amount"
            type="number"
            required
            min="0"
            step={1}
          />
        </div>
        
        <div>
          <label className="block text-sm font-medium text-navy">Tipo</label>
          <select
            name="type"
            className="mt-1 block w-full rounded-md border-gray shadow-sm focus:border-primary focus:ring-primary sm:text-sm"
            required
          >
            <option value="percentage">Porcentaje</option>
            <option value="fixed">Monto Fijo</option>
          </select>
        </div>

        <div className="sm:col-span-2">
          <Input
            label="Razón"
            name="reason"
            required
            placeholder="ej: Descuento familiar"
          />
        </div>

        <div>
          <Input
            label="Fecha Inicio"
            name="startDate"
            type="date"
            required
          />
        </div>

        <div>
          <Input
            label="Fecha Fin (opcional)"
            name="endDate"
            type="date"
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
          Agregar Descuento
        </Button>
      </div>
    </form>
  );
}