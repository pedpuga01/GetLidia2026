import React, { useEffect, useState } from 'react';
import { usePreEnrollmentStore } from '@/stores/usePreEnrollmentStore';
import { PreEnrollmentList } from './components/PreEnrollmentList';
import { PreEnrollmentStats } from './components/PreEnrollmentStats';
import { PreEnrollmentFilters } from './components/PreEnrollmentFilters';
import { useToast } from '@/shared/hooks/useToast';

export function PreEnrollmentsPage() {
  const { preEnrollments, fetchPreEnrollments, updatePreEnrollmentStatus } = usePreEnrollmentStore();
  const [status, setStatus] = useState<string>('all');
  const [searchTerm, setSearchTerm] = useState('');
  const toast = useToast();

  useEffect(() => {
    fetchPreEnrollments();
  }, [fetchPreEnrollments]);

  const filteredPreEnrollments = preEnrollments.filter(pe => {
    const matchesStatus = status === 'all' ? true : pe.status === status;
    const matchesSearch = searchTerm === '' ? true : 
      `${pe.studentInfo.firstName} ${pe.studentInfo.lastName}`
        .toLowerCase()
        .includes(searchTerm.toLowerCase());
    return matchesStatus && matchesSearch;
  });

  const handleStatusChange = async (id: string, newStatus: string, notes?: string) => {
    try {
      await updatePreEnrollmentStatus(id, newStatus as any, notes);
      toast.success({
        title: 'Estado actualizado',
        message: 'La prematrícula se ha actualizado correctamente'
      });
    } catch (error) {
      toast.error({
        title: 'Error',
        message: 'No se pudo actualizar el estado'
      });
    }
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold text-navy">Prematrículas</h1>
        <p className="mt-2 text-gray">
          Gestiona las solicitudes de prematrícula y conviértelas en matrículas formales
        </p>
      </div>

      <PreEnrollmentStats preEnrollments={preEnrollments} />

      <div className="bg-white shadow-sm rounded-lg">
        <div className="p-6">
          <PreEnrollmentFilters
            status={status}
            onStatusChange={setStatus}
            searchTerm={searchTerm}
            onSearchChange={setSearchTerm}
          />

          <div className="mt-6">
            <PreEnrollmentList
              preEnrollments={filteredPreEnrollments}
              onStatusChange={handleStatusChange}
            />
          </div>
        </div>
      </div>
    </div>
  );
}