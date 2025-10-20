import React, { useState } from 'react';
import { Student } from '@/types/student';
import { Input } from '@/shared/components/ui/Input';
import { useRutInput } from '@/lib/hooks/useRutInput';

type GuardianFormProps = {
  student?: Student;
};

export function GuardianForm({ student }: GuardianFormProps) {
  const [hasGuardian, setHasGuardian] = useState(student?.hasGuardian ?? false);
  const rut = useRutInput(student?.guardian?.documentId);

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h2 className="text-lg font-medium text-navy">Apoderado</h2>
        <div className="flex items-center">
          <input
            type="checkbox"
            name="hasGuardian"
            id="hasGuardian"
            checked={hasGuardian}
            onChange={(e) => setHasGuardian(e.target.checked)}
            value="true"
            className="h-4 w-4 text-primary focus:ring-primary border-gray rounded"
          />
          <label htmlFor="hasGuardian" className="ml-2 block text-sm text-navy">
            ¿Tiene apoderado?
          </label>
        </div>
      </div>

      {hasGuardian && (
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
          <div>
            <Input
              label="Nombres"
              name="guardianFirstName"
              required
            />
          </div>

          <div>
            <Input
              label="Apellido Paterno"
              name="guardianLastName"
              required
            />
          </div>

          <div>
            <Input
              label="Apellido Materno"
              name="guardianSecondLastName"
              required
            />
          </div>

          <div>
            <Input
              label="RUT"
              name="guardianDocumentId"
              required
              value={rut.value}
              onChange={rut.onChange}
              error={rut.error}
              placeholder="12.345.678-9"
            />
          </div>

          <div>
            <Input
              label="Email"
              name="guardianEmail"
              type="email"
              required
            />
          </div>

          <div>
            <Input
              label="Teléfono"
              name="guardianPhone"
              type="tel"
              required
              placeholder="+56 9 1234 5678"
            />
          </div>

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
      )}
    </div>
  );
}