import React from 'react';
import { Input } from '@/components/ui/Input';
import { Button } from '@/components/ui/Button';

type PaymentScheduleFormProps = {
  onSubmit: (data: {
    name: string;
    billingDay: number;
    gracePeriodDays: number;
    lateFeePercentage?: number;
    isDefault: boolean;
  }) => void;
  onCancel: () => void;
  initialData?: any;
};

export function PaymentScheduleForm({ onSubmit, onCancel, initialData }: PaymentScheduleFormProps) {
  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const formData = new FormData(e.currentTarget);
    
    const scheduleData = {
      name: formData.get('name') as string,
      billingDay: Number(formData.get('billingDay')),
      gracePeriodDays: Number(formData.get('gracePeriodDays')),
      lateFeePercentage: formData.get('lateFeePercentage') 
        ? Number(formData.get('lateFeePercentage'))
        : undefined,
      isDefault: formData.get('isDefault') === 'on',
    };

    onSubmit(scheduleData);
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
        <div className="sm:col-span-2">
          <Input
            label="Nombre del Calendario"
            name="name"
            required
            defaultValue={initialData?.name}
            className="border-gray"
          />
        </div>

        <Input
          label="Día de Cobro"
          name="billingDay"
          type="number"
          required
          min="1"
          max="28"
          defaultValue={initialData?.billingDay}
          className="border-gray"
        />

        <Input
          label="Días de Gracia"
          name="gracePeriodDays"
          type="number"
          required
          min="0"
          max="15"
          defaultValue={initialData?.gracePeriodDays}
          className="border-gray"
        />

        <Input
          label="Porcentaje de Mora"
          name="lateFeePercentage"
          type="number"
          min="0"
          max="100"
          step="0.01"
          defaultValue={initialData?.lateFeePercentage}
          className="border-gray"
        />

        <div className="sm:col-span-2">
          <label className="flex items-center gap-2">
            <input
              type="checkbox"
              name="isDefault"
              defaultChecked={initialData?.isDefault}
              className="h-4 w-4 text-primary rounded border-gray focus:ring-primary"
            />
            <span className="text-sm text-navy">Establecer como calendario predeterminado</span>
          </label>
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
          {initialData ? 'Actualizar Calendario' : 'Crear Calendario'}
        </Button>
      </div>
    </form>
  );
}