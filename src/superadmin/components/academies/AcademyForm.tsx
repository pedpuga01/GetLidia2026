import React from 'react';
import { Input } from '@/shared/components/ui/Input';
import { Button } from '@/shared/components/ui/Button';

type AcademyFormProps = {
  onSubmit: (data: any) => void;
  onCancel: () => void;
  initialData?: any;
};

export function AcademyForm({ onSubmit, onCancel, initialData }: AcademyFormProps) {
  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const formData = new FormData(e.currentTarget);
    
    const academyData = {
      name: formData.get('name'),
      email: formData.get('email'),
      phone: formData.get('phone'),
      address: formData.get('address'),
      contractStartDate: formData.get('contractStartDate'),
      contractEndDate: formData.get('contractEndDate') || null,
      pricing: formData.get('pricing'),
    };

    onSubmit(academyData);
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
        <div className="sm:col-span-2">
          <Input
            label="Nombre de la Academia"
            name="name"
            required
            defaultValue={initialData?.name}
          />
        </div>

        <div>
          <Input
            label="Email de Contacto"
            name="email"
            type="email"
            required
            defaultValue={initialData?.email}
          />
        </div>

        <div>
          <Input
            label="Teléfono"
            name="phone"
            type="tel"
            required
            defaultValue={initialData?.phone}
          />
        </div>

        <div className="sm:col-span-2">
          <Input
            label="Dirección"
            name="address"
            required
            defaultValue={initialData?.address}
          />
        </div>

        <div>
          <Input
            label="Inicio de Contrato"
            name="contractStartDate"
            type="date"
            required
            defaultValue={initialData?.contractStartDate}
          />
        </div>

        <div>
          <Input
            label="Fin de Contrato"
            name="contractEndDate"
            type="date"
            defaultValue={initialData?.contractEndDate}
          />
        </div>

        <div className="sm:col-span-2">
          <label className="block text-sm font-medium text-navy">
            Plan de Precios
          </label>
          <select
            name="pricing"
            className="mt-1 block w-full rounded-md border-gray shadow-sm focus:border-primary focus:ring-primary sm:text-sm"
            required
            defaultValue={initialData?.pricing}
          >
            <option value="">Seleccionar plan</option>
            <option value="basic">Básico - $49.990/mes</option>
            <option value="pro">Profesional - $99.990/mes</option>
            <option value="enterprise">Empresarial - $199.990/mes</option>
          </select>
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
          {initialData ? 'Actualizar Academia' : 'Crear Academia'}
        </Button>
      </div>
    </form>
  );
}