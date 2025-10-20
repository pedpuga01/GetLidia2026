import React, { useEffect } from 'react';
import { Plus } from 'lucide-react';
import { useAcademyStore } from '@/superadmin/stores/useAcademyStore';
import { AcademyGrid } from '@/superadmin/components/academies/AcademyGrid';
import { AcademyStats } from '@/superadmin/components/academies/AcademyStats';
import { Button } from '@/shared/components/ui/Button';
import { useToast } from '@/shared/hooks/useToast';

export function AcademiesPage() {
  const { academies, fetchAcademies, deleteAcademy } = useAcademyStore();
  const toast = useToast();

  useEffect(() => {
    fetchAcademies();
  }, [fetchAcademies]);

  const handleDelete = async (id: string) => {
    if (window.confirm('¿Estás seguro de eliminar esta academia?')) {
      try {
        await deleteAcademy(id);
        toast.success({
          title: 'Academia eliminada',
          message: 'La academia se ha eliminado correctamente'
        });
      } catch (error) {
        toast.error({
          title: 'Error',
          message: 'No se pudo eliminar la academia'
        });
      }
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-3xl font-bold text-navy">Gestión de Academias</h1>
        <Button icon={Plus}>
          Nueva Academia
        </Button>
      </div>

      <AcademyStats academies={academies} />
      <AcademyGrid
        academies={academies}
        onView={(id) => console.log('View academy:', id)}
        onEdit={(id) => console.log('Edit academy:', id)}
        onDelete={handleDelete}
      />
    </div>
  );
}