import React, { useState } from 'react';
import { Input } from '@/components/ui/Input';
import { Button } from '@/components/ui/Button';
import { Student } from '@/types/student';
import { useRutInput } from '@/lib/hooks/useRutInput';
import { regions } from '@/data/regions';

type StudentFormProps = {
  student?: Student;
  onSubmit: (data: any) => void;
  onCancel: () => void;
};

export function StudentForm({ student, onSubmit, onCancel }: StudentFormProps) {
  const [hasGuardian, setHasGuardian] = useState(student?.hasGuardian ?? false);
  const studentRut = useRutInput(student?.documentId);
  const guardianRut = useRutInput(student?.guardian?.documentId);

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const formData = new FormData(e.currentTarget);
    
    const studentData = {
      firstName: formData.get('firstName'),
      lastName: formData.get('lastName'),
      secondLastName: formData.get('secondLastName'),
      documentId: studentRut.value,
      email: formData.get('email'),
      phone: formData.get('phone'),
      birthDate: formData.get('birthDate'),
      hasGuardian,
      address: {
        street: formData.get('street'),
        number: formData.get('number'),
        unit: formData.get('unit'),
        commune: formData.get('commune'),
        region: Number(formData.get('region')),
      },
      emergencyContact: {
        name: formData.get('emergencyName'),
        phone: formData.get('emergencyPhone'),
        relationship: formData.get('emergencyRelationship'),
      },
      notes: formData.get('notes'),
    };

    if (hasGuardian) {
      studentData.guardian = {
        firstName: formData.get('guardianFirstName'),
        lastName: formData.get('guardianLastName'),
        secondLastName: formData.get('guardianSecondLastName'),
        documentId: guardianRut.value,
        email: formData.get('guardianEmail'),
        phone: formData.get('guardianPhone'),
        relationship: formData.get('guardianRelationship'),
      };
    }

    onSubmit(studentData);
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-8">
      <div className="space-y-6 border border-gray-200 rounded-lg p-6">
        <h3 className="text-lg font-medium text-navy">Información del Estudiante</h3>
        
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
          <Input
            label="Nombre"
            name="firstName"
            required
            defaultValue={student?.firstName}
            className="border-gray"
          />
          <Input
            label="Apellido Paterno"
            name="lastName"
            required
            defaultValue={student?.lastName}
            className="border-gray"
          />
          <Input
            label="Apellido Materno"
            name="secondLastName"
            required
            defaultValue={student?.secondLastName}
            className="border-gray"
          />
          <Input
            label="RUT"
            value={studentRut.value}
            onChange={studentRut.onChange}
            error={studentRut.error}
            required
            className="border-gray"
          />
          <Input
            label="Correo Electrónico"
            name="email"
            type="email"
            required
            defaultValue={student?.email}
            className="border-gray"
          />
          <Input
            label="Teléfono"
            name="phone"
            type="tel"
            placeholder="+56 9 1234 5678"
            defaultValue={student?.phone}
            className="border-gray"
          />
          <Input
            label="Fecha de Nacimiento"
            name="birthDate"
            type="date"
            required
            defaultValue={student?.birthDate?.split('T')[0]}
            className="border-gray"
          />

          <div className="sm:col-span-2">
            <label className="flex items-center gap-2">
              <input
                type="checkbox"
                checked={hasGuardian}
                onChange={(e) => setHasGuardian(e.target.checked)}
                className="h-4 w-4 text-primary rounded border-gray focus:ring-primary"
              />
              <span className="text-sm text-navy">¿Requiere Apoderado?</span>
            </label>
          </div>
        </div>
      </div>

      {hasGuardian && (
        <div className="space-y-6 border border-gray-200 rounded-lg p-6">
          <h3 className="text-lg font-medium text-navy">Información del Apoderado</h3>
          
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
            <Input
              label="Nombre"
              name="guardianFirstName"
              required
              className="border-gray"
            />
            <Input
              label="Apellido Paterno"
              name="guardianLastName"
              required
              className="border-gray"
            />
            <Input
              label="Apellido Materno"
              name="guardianSecondLastName"
              required
              className="border-gray"
            />
            <Input
              label="RUT"
              value={guardianRut.value}
              onChange={guardianRut.onChange}
              error={guardianRut.error}
              required
              className="border-gray"
            />
            <Input
              label="Correo Electrónico"
              name="guardianEmail"
              type="email"
              required
              className="border-gray"
            />
            <Input
              label="Teléfono"
              name="guardianPhone"
              type="tel"
              required
              placeholder="+56 9 1234 5678"
              className="border-gray"
            />
            <div>
              <label className="block text-sm font-medium text-navy">
                Relación con el Estudiante
              </label>
              <select
                name="guardianRelationship"
                required
                className="mt-1 block w-full rounded-md border-gray shadow-sm focus:border-primary focus:ring-primary sm:text-sm"
              >
                <option value="">Seleccione una relación</option>
                <option value="mother">Madre</option>
                <option value="father">Padre</option>
                <option value="grandparent">Abuelo/a</option>
                <option value="sibling">Hermano/a</option>
                <option value="other">Otro</option>
              </select>
            </div>
          </div>
        </div>
      )}

      <div className="space-y-6 border border-gray-200 rounded-lg p-6">
        <h3 className="text-lg font-medium text-navy">Dirección</h3>
        
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
          <Input
            label="Calle"
            name="street"
            required
            defaultValue={student?.address.street}
            className="border-gray"
          />
          <Input
            label="Número"
            name="number"
            required
            defaultValue={student?.address.number}
            className="border-gray"
          />
          <Input
            label="Departamento"
            name="unit"
            defaultValue={student?.address.unit}
            className="border-gray"
          />
          <Input
            label="Comuna"
            name="commune"
            required
            defaultValue={student?.address.commune}
            className="border-gray"
          />
          <div>
            <label className="block text-sm font-medium text-navy">Región</label>
            <select
              name="region"
              required
              defaultValue={student?.address.region}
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
        <h3 className="text-lg font-medium text-navy">Contacto de Emergencia</h3>
        
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
          <Input
            label="Nombre Completo"
            name="emergencyName"
            required
            defaultValue={student?.emergencyContact?.name}
            className="border-gray"
          />
          <Input
            label="Teléfono"
            name="emergencyPhone"
            type="tel"
            required
            placeholder="+56 9 1234 5678"
            defaultValue={student?.emergencyContact?.phone}
            className="border-gray"
          />
          <div>
            <label className="block text-sm font-medium text-navy">
              Relación con el Estudiante
            </label>
            <select
              name="emergencyRelationship"
              required
              defaultValue={student?.emergencyContact?.relationship}
              className="mt-1 block w-full rounded-md border-gray shadow-sm focus:border-primary focus:ring-primary sm:text-sm"
            >
              <option value="">Seleccione una relación</option>
              <option value="parent">Padre/Madre</option>
              <option value="sibling">Hermano/a</option>
              <option value="grandparent">Abuelo/a</option>
              <option value="uncle">Tío/a</option>
              <option value="friend">Amigo/a</option>
              <option value="other">Otro</option>
            </select>
          </div>
        </div>
      </div>

      <div className="space-y-6 border border-gray-200 rounded-lg p-6">
        <h3 className="text-lg font-medium text-navy">Notas Adicionales</h3>
        
        <div>
          <Input
            as="textarea"
            name="notes"
            rows={4}
            placeholder="Ingrese cualquier información adicional relevante..."
            defaultValue={student?.notes}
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
          {student ? 'Actualizar' : 'Crear'}
        </Button>
      </div>
    </form>
  );
}