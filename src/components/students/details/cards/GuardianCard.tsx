import React from 'react';
import { useStudentStore } from '@/stores/useStudentStore';
import { DetailCard } from '@/components/ui/DetailCard';

type GuardianCardProps = {
  guardianId?: string;
};

export function GuardianCard({ guardianId }: GuardianCardProps) {
  const { students } = useStudentStore();
  const guardian = guardianId ? students.find(s => s.id === guardianId) : null;

  if (!guardian) {
    return null;
  }

  return (
    <DetailCard title="Apoderado">
      <dl className="grid grid-cols-1 gap-4">
        <div>
          <dt className="text-sm font-medium text-gray-500">Nombre Completo</dt>
          <dd className="text-lg text-gray-900">
            {`${guardian.firstName} ${guardian.lastName} ${guardian.secondLastName}`}
          </dd>
        </div>
        <div>
          <dt className="text-sm font-medium text-gray-500">Email</dt>
          <dd className="text-lg text-gray-900">{guardian.email}</dd>
        </div>
      </dl>
    </DetailCard>
  );
}