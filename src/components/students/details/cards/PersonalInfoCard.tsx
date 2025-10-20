import React from 'react';
import { Student } from '@/types/student';
import { formatDate } from '@/lib/dateUtils';
import { StatusBadge } from '@/components/ui/StatusBadge';
import { DetailCard } from '@/components/ui/DetailCard';

type PersonalInfoCardProps = {
  student: Student;
};

export function PersonalInfoCard({ student }: PersonalInfoCardProps) {
  return (
    <DetailCard title="Información Personal">
      <dl className="grid grid-cols-1 gap-4">
        <div>
          <dt className="text-sm font-medium text-gray-500">Nombre Completo</dt>
          <dd className="text-lg text-gray-900">
            {`${student.firstName} ${student.lastName} ${student.secondLastName}`}
          </dd>
        </div>
        <div>
          <dt className="text-sm font-medium text-gray-500">RUT/Pasaporte</dt>
          <dd className="text-lg text-gray-900">{student.documentId}</dd>
        </div>
        <div>
          <dt className="text-sm font-medium text-gray-500">Email</dt>
          <dd className="text-lg text-gray-900">{student.email}</dd>
        </div>
        <div>
          <dt className="text-sm font-medium text-gray-500">Fecha de Nacimiento</dt>
          <dd className="text-lg text-gray-900">{formatDate(student.birthDate)}</dd>
        </div>
        <div>
          <dt className="text-sm font-medium text-gray-500">Estado</dt>
          <dd>
            <StatusBadge status={student.status} />
          </dd>
        </div>
        <div>
          <dt className="text-sm font-medium text-gray-500">Fecha de Matrícula</dt>
          <dd className="text-lg text-gray-900">{formatDate(student.enrollmentDate)}</dd>
        </div>
      </dl>
    </DetailCard>
  );
}