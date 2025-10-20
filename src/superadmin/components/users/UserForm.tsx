import React from 'react';
import { Input } from '@/shared/components/ui/Input';
import { Button } from '@/shared/components/ui/Button';

type UserFormProps = {
  onSubmit: (data: any) => void;
  onCancel: () => void;
  initialData?: any;
};

export function UserForm({ onSubmit, onCancel, initialData }: UserFormProps) {
  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const formData = new FormData(e.currentTarget);
    
    const userData = {
      email: formData.get('email'),
      role: formData.get('role'),
      isActive: formData.get('isActive') === 'true',
    };

    onSubmit(userData);
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      <div className="grid grid-cols-1 gap-6">
        <div>
          <Input
            label="Email"
            name="email"
            type="email"
            required
            defaultValue={initialData?.email}
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-navy">
            Rol
          </label>
          <select
            name="role"
            className="mt-1 block w-full rounded-md border-gray shadow-sm focus:border-primary focus:ring-primary sm:text-sm"
            required
            defaultValue={initialData?.role}
          >
            <option value="superadmin">Superadmin</option>
            <option value="support">Soporte</option>
          </select>
        </div>

        <div>
          <label className="block text-sm font-medium text-navy">
            Estado
          </label>
          <select
            name="isActive"
            className="mt-1 block w-full rounded-md border-gray shadow-sm focus:border-primary focus:ring-primary sm:text-sm"
            required
            defaultValue={initialData?.isActive?.toString()}
          >
            <option value="true">Activo</option>
            <option value="false">Inactivo</option>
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
          {initialData ? 'Actualizar Usuario' : 'Crear Usuario'}
        </Button>
      </div>
    </form>
  );
}