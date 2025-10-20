import React from 'react';
import { Input } from '@/components/ui/Input';
import { Button } from '@/components/ui/Button';

type DiscountFormProps = {
  onSubmit: (data: {
    name: string;
    type: 'percentage' | 'fixed';
    value: number;
    startDate: string;
    endDate?: string;
    conditions: {
      minCourses?: number;
      familyDiscount?: boolean;
      earlyPayment?: boolean;
    };
  }) => void;
  onCancel: () => void;
  initialData?: any;
};

export function DiscountForm({ onSubmit, onCancel, initialData }: DiscountFormProps) {
  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const formData = new FormData(e.currentTarget);
    
    const discountData = {
      name: formData.get('name') as string,
      type: formData.get('type') as 'percentage' | 'fixed',
      value: Number(formData.get('value')),
      startDate: formData.get('startDate') as string,
      endDate: formData.get('endDate') as string || undefined,
      conditions: {
        minCourses: Number(formData.get('minCourses')) || undefined,
        familyDiscount: formData.get('familyDiscount') === 'on',
        earlyPayment: formData.get('earlyPayment') === 'on',
      }
    };

    onSubmit(discountData);
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
        <div className="sm:col-span-2">
          <Input
            label="Nombre del Descuento"
            name="name"
            required
            defaultValue={initialData?.name}
            className="border-gray"
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-navy">Tipo</label>
          <select
            name="type"
            required
            defaultValue={initialData?.type || 'percentage'}
            className="mt-1 block w-full rounded-md border-gray shadow-sm focus:border-primary focus:ring-primary sm:text-sm"
          >
            <option value="percentage">Porcentaje</option>
            <option value="fixed">Monto Fijo</option>
          </select>
        </div>

        <Input
          label="Valor"
          name="value"
          type="number"
          required
          min="0"
          defaultValue={initialData?.value}
          className="border-gray"
        />

        <Input
          label="Fecha Inicio"
          name="startDate"
          type="date"
          required
          defaultValue={initialData?.startDate?.split('T')[0]}
          className="border-gray"
        />

        <Input
          label="Fecha Fin (opcional)"
          name="endDate"
          type="date"
          defaultValue={initialData?.endDate?.split('T')[0]}
          className="border-gray"
        />

        <div className="sm:col-span-2">
          <h4 className="text-sm font-medium text-navy mb-4">Condiciones</h4>
          <div className="space-y-4">
            <Input
              label="Mínimo de Cursos"
              name="minCourses"
              type="number"
              min="0"
              defaultValue={initialData?.conditions?.minCourses}
              className="border-gray"
            />

            <label className="flex items-center gap-2">
              <input
                type="checkbox"
                name="familyDiscount"
                defaultChecked={initialData?.conditions?.familyDiscount}
                className="h-4 w-4 text-primary rounded border-gray focus:ring-primary"
              />
              <span className="text-sm text-navy">Descuento Familiar</span>
            </label>

            <label className="flex items-center gap-2">
              <input
                type="checkbox"
                name="earlyPayment"
                defaultChecked={initialData?.conditions?.earlyPayment}
                className="h-4 w-4 text-primary rounded border-gray focus:ring-primary"
              />
              <span className="text-sm text-navy">Pago Anticipado</span>
            </label>
          </div>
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
          {initialData ? 'Actualizar Descuento' : 'Crear Descuento'}
        </Button>
      </div>
    </form>
  );
}