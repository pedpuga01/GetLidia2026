import React from 'react';
import { AcademyCard } from './AcademyCard';
import { EmptyState } from '@/shared/components/ui/EmptyState';
import { Building2 } from 'lucide-react';

type AcademyGridProps = {
  academies: any[];
  onView: (id: string) => void;
  onEdit: (id: string) => void;
  onDelete: (id: string) => void;
};

export function AcademyGrid({ academies, onView, onEdit, onDelete }: AcademyGridProps) {
  if (academies.length === 0) {
    return (
      <EmptyState
        icon={Building2}
        title="No hay academias"
        description="No se encontraron academias registradas en el sistema."
      />
    );
  }

  return (
    <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
      {academies.map((academy) => (
        <AcademyCard
          key={academy.id}
          academy={academy}
          onView={onView}
          onEdit={onEdit}
          onDelete={onDelete}
        />
      ))}
    </div>
  );
}