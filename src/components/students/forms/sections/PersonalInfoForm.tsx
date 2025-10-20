import React from 'react';
import { Student } from '@/types/student';
import { Input } from '@/shared/components/ui/Input';
import { useRutInput } from '@/lib/hooks/useRutInput';

type PersonalInfoFormProps = {
  student?: Student;
};

export function PersonalInfoForm({ student }: PersonalInfoFormProps) {
  const rut = useRutInput(student?.documentId);

  return (
    <div className="space-y-6">
      <h2 className="text-lg font-medium text-navy">Información Personal</h2>
      
      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
        <div>
          <Input
            label="Nombres"
            name="firstName"
            required
            defaultValue={student?.firstName}
          />
        </div>

        <div>
          <Input
            label="Apellido Paterno"
            name="lastName"
            required
            defaultValue={student?.lastName}
          />
        </div>

        <div>
          <Input
            label="Apellido Materno"
            name="secondLastName"
            required
            defaultValue={student?.secondLastName}
          />
        </div>

        <div>
          <Input
            label="RUT"
            name="documentId"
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
            name="email"
            type="email"
            required
            defaultValue={student?.email}
          />
        </div>

        <div>
          <Input
            label="Teléfono"
            name="phone"
            type="tel"
            defaultValue={student?.phone}
            placeholder="+56 9 1234 5678"
          />
        </div>

        <div>
          <Input
            label="Fecha de Nacimiento"
            name="birthDate"
            type="date"
            required
            defaultValue={student?.birthDate?.split('T')[0]}
          />
        </div>
      </div>

      <div className="space-y-4">
        <h3 className="text-sm font-medium text-navy">Contacto de Emergencia</h3>
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
          <Input
            label="Nombre"
            name="emergencyContact.name"
            defaultValue={student?.emergencyContact?.name}
          />
          <Input
            label="Teléfono"
            name="emergencyContact.phone"
            type="tel"
            defaultValue={student?.emergencyContact?.phone}
          />
          <Input
            label="Parentesco"
            name="emergencyContact.relationship"
            defaultValue={student?.emergencyContact?.relationship}
          />
        </div>
      </div>

      <div>
        <Input
          label="Notas Adicionales"
          name="notes"
          as="textarea"
          rows={3}
          defaultValue={student?.notes}
          placeholder="Información adicional relevante..."
        />
      </div>
    </div>
  );
}