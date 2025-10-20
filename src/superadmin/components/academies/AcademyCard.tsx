import React from 'react';
import { Eye, Pencil, Trash2 } from 'lucide-react';
import { formatDate } from '@/shared/utils/date';
import { Button } from '@/shared/components/ui/Button';
import { Academy } from '@/types/academy';

type AcademyCardProps = {
  academy: Academy;
  onView: (id: string) => void;
  onEdit: (id: string) => void;
  onDelete: (id: string) => void;
};

export function AcademyCard({ academy, onView, onEdit, onDelete }: AcademyCardProps) {
  return (
    <div className="bg-white rounded-lg shadow-sm p-6">
      <div className="flex justify-between items-start">
        <div>
          <h3 className="text-lg font-semibold text-navy">{academy.name}</h3>
          <p className="text-gray mt-1">{academy.contactInfo.email}</p>
        </div>
        <span className={`px-3 py-1 rounded-full text-sm font-medium ${
          academy.status === 'active' 
            ? 'bg-green-100 text-green-800' 
            : 'bg-red-100 text-red-800'
        }`}>
          {academy.status === 'active' ? 'Activa' : 'Inactiva'}
        </span>
      </div>

      <div className="mt-4 text-sm text-gray">
        <p>Inicio contrato: {formatDate(academy.contractStartDate)}</p>
        {academy.contractEndDate && (
          <p>Fin contrato: {formatDate(academy.contractEndDate)}</p>
        )}
      </div>

      <div className="mt-6 flex justify-end gap-2">
        <Button
          variant="ghost"
          onClick={() => onView(academy.id)}
          icon={Eye}
        >
          Ver
        </Button>
        <Button
          variant="ghost"
          onClick={() => onEdit(academy.id)}
          icon={Pencil}
        >
          Editar
        </Button>
        <Button
          variant="ghost"
          onClick={() => onDelete(academy.id)}
          icon={Trash2}
          className="text-primary hover:text-primary-dark"
        >
          Eliminar
        </Button>
      </div>
    </div>
  );
}