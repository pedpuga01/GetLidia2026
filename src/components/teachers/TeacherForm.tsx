import React, { useState } from 'react';
import { Input } from '@/components/ui/Input';
import { Button } from '@/components/ui/Button';
import { Teacher } from '@/types/teacher';
import { useRutInput } from '@/lib/hooks/useRutInput';
import { regions } from '@/data/regions';

type TeacherFormProps = {
  teacher?: Teacher;
  onSubmit: (data: any) => void;
  onCancel: () => void;
  readOnly?: boolean;
};

export function TeacherForm({ teacher, onSubmit, onCancel, readOnly }: TeacherFormProps) {
  const rut = useRutInput(teacher?.documentId);
  const [photoPreview, setPhotoPreview] = useState<string | null>(null);

  const handlePhotoChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setPhotoPreview(reader.result as string);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const formData = new FormData(e.currentTarget);
    
    const teacherData = {
      firstName: formData.get('firstName'),
      lastName: formData.get('lastName'),
      documentId: rut.value,
      email: formData.get('email'),
      phone: formData.get('phone'),
      specialties: (formData.get('specialties') as string).split(',').map(s => s.trim()),
      hourlyRate: Number(formData.get('hourlyRate')),
      status: formData.get('status'),
      photo: photoPreview,
      bankInfo: {
        bank: formData.get('bank'),
        accountType: formData.get('accountType'),
        accountNumber: formData.get('accountNumber'),
        accountHolder: formData.get('accountHolder'),
      },
      address: {
        street: formData.get('street'),
        number: formData.get('number'),
        unit: formData.get('unit'),
        commune: formData.get('commune'),
        region: Number(formData.get('region')),
      },
    };

    onSubmit(teacherData);
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-8">
      <div className="space-y-6 border border-gray-200 rounded-lg p-6">
        <h2 className="text-lg font-medium text-navy">Información Personal</h2>
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
          <div className="sm:col-span-2">
            <label className="block text-sm font-medium text-navy mb-2">Fotografía</label>
            <div className="flex items-center gap-4">
              {(photoPreview || teacher?.photo) && (
                <img
                  src={photoPreview || teacher?.photo}
                  alt="Vista previa"
                  className="h-24 w-24 rounded-full object-cover border border-gray"
                />
              )}
              <Input
                type="file"
                accept="image/*"
                onChange={handlePhotoChange}
                className="border-gray"
                disabled={readOnly}
              />
            </div>
          </div>

          <Input
            label="Nombres"
            name="firstName"
            required
            defaultValue={teacher?.firstName}
            readOnly={readOnly}
            className="border-gray"
          />
          <Input
            label="Apellidos"
            name="lastName"
            required
            defaultValue={teacher?.lastName}
            readOnly={readOnly}
            className="border-gray"
          />
          <Input
            label="RUT"
            value={rut.value}
            onChange={rut.onChange}
            error={rut.error}
            readOnly={readOnly}
            className="border-gray"
          />
          <Input
            label="Email"
            name="email"
            type="email"
            required
            defaultValue={teacher?.email}
            readOnly={readOnly}
            className="border-gray"
          />
          <Input
            label="Teléfono"
            name="phone"
            type="tel"
            required
            defaultValue={teacher?.phone}
            placeholder="+56 9 1234 5678"
            readOnly={readOnly}
            className="border-gray"
          />
        </div>
      </div>

      <div className="space-y-6 border border-gray-200 rounded-lg p-6">
        <h2 className="text-lg font-medium text-navy">Dirección</h2>
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
          <Input
            label="Calle"
            name="street"
            required
            defaultValue={teacher?.address?.street}
            readOnly={readOnly}
            className="border-gray"
          />
          <Input
            label="Número"
            name="number"
            required
            defaultValue={teacher?.address?.number}
            readOnly={readOnly}
            className="border-gray"
          />
          <Input
            label="Departamento/Oficina"
            name="unit"
            defaultValue={teacher?.address?.unit}
            readOnly={readOnly}
            className="border-gray"
          />
          <Input
            label="Comuna"
            name="commune"
            required
            defaultValue={teacher?.address?.commune}
            readOnly={readOnly}
            className="border-gray"
          />
          <div>
            <label className="block text-sm font-medium text-navy">Región</label>
            <select
              name="region"
              required
              defaultValue={teacher?.address?.region}
              disabled={readOnly}
              className="mt-1 block w-full rounded-md border-gray shadow-sm focus:border-primary focus:ring-primary sm:text-sm"
            >
              <option value="">Seleccione una región</option>
              {regions.map(region => (
                <option key={region.id} value={region.id}>
                  {region.name}
                </option>
              ))}
            </select>
          </div>
        </div>
      </div>

      <div className="space-y-6 border border-gray-200 rounded-lg p-6">
        <h2 className="text-lg font-medium text-navy">Información Bancaria</h2>
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
          <Input
            label="Banco"
            name="bank"
            required
            defaultValue={teacher?.bankInfo?.bank}
            readOnly={readOnly}
            className="border-gray"
          />
          <div>
            <label className="block text-sm font-medium text-navy">Tipo de Cuenta</label>
            <select
              name="accountType"
              required
              defaultValue={teacher?.bankInfo?.accountType}
              disabled={readOnly}
              className="mt-1 block w-full rounded-md border-gray shadow-sm focus:border-primary focus:ring-primary sm:text-sm"
            >
              <option value="">Seleccione tipo de cuenta</option>
              <option value="corriente">Cuenta Corriente</option>
              <option value="vista">Cuenta Vista</option>
              <option value="ahorro">Cuenta de Ahorro</option>
            </select>
          </div>
          <Input
            label="Número de Cuenta"
            name="accountNumber"
            required
            defaultValue={teacher?.bankInfo?.accountNumber}
            readOnly={readOnly}
            className="border-gray"
          />
          <Input
            label="Nombre Titular"
            name="accountHolder"
            required
            defaultValue={teacher?.bankInfo?.accountHolder}
            readOnly={readOnly}
            className="border-gray"
          />
        </div>
      </div>

      <div className="space-y-6 border border-gray-200 rounded-lg p-6">
        <h2 className="text-lg font-medium text-navy">Información Profesional</h2>
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
          <div className="sm:col-span-2">
            <Input
              label="Especialidades (separadas por comas)"
              name="specialties"
              required
              defaultValue={teacher?.specialties.join(', ')}
              readOnly={readOnly}
              className="border-gray"
            />
          </div>
          <Input
            label="Valor Hora"
            name="hourlyRate"
            type="number"
            min="0"
            required
            defaultValue={teacher?.hourlyRate}
            readOnly={readOnly}
            className="border-gray"
          />
          <div>
            <label className="block text-sm font-medium text-navy">Estado</label>
            <select
              name="status"
              required
              defaultValue={teacher?.status ?? 'active'}
              disabled={readOnly}
              className="mt-1 block w-full rounded-md border-gray shadow-sm focus:border-primary focus:ring-primary sm:text-sm"
            >
              <option value="active">Activo</option>
              <option value="inactive">Inactivo</option>
            </select>
          </div>
        </div>
      </div>

      {!readOnly && (
        <div className="flex justify-end gap-4">
          <Button
            type="button"
            variant="outline"
            onClick={onCancel}
          >
            Cancelar
          </Button>
          <Button type="submit">
            {teacher ? 'Actualizar' : 'Crear'}
          </Button>
        </div>
      )}
    </form>
  );
}