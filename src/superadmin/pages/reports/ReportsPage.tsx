import React, { useState } from 'react';
import { Download } from 'lucide-react';
import { usePaymentStore } from '@/stores/usePaymentStore';
import { useAcademyStore } from '@/superadmin/stores/useAcademyStore';
import { Button } from '@/shared/components/ui/Button';
import { downloadCsv, generatePaymentsCsv } from '@/shared/utils/csv';

export function ReportsPage() {
  const [startDate, setStartDate] = useState('');
  const [endDate, setEndDate] = useState('');
  const [selectedAcademy, setSelectedAcademy] = useState('all');

  const { payments } = usePaymentStore();
  const { academies } = useAcademyStore();

  const filteredPayments = payments.filter(payment => {
    const matchesDate = (!startDate || payment.createdAt >= startDate) &&
                       (!endDate || payment.createdAt <= endDate);
    const matchesAcademy = selectedAcademy === 'all' || payment.academyId === selectedAcademy;
    return matchesDate && matchesAcademy;
  });

  const handleExport = () => {
    const csvData = generatePaymentsCsv(filteredPayments);
    const academy = selectedAcademy === 'all' ? 'todas' : 
      academies.find(a => a.id === selectedAcademy)?.name || 'academia';
    downloadCsv(csvData, `reporte_pagos_${academy}`);
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-3xl font-bold text-navy">Reportes Financieros</h1>
      </div>

      <div className="bg-white shadow-sm rounded-lg p-6">
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-3">
          <div>
            <label className="block text-sm font-medium text-navy">Academia</label>
            <select
              value={selectedAcademy}
              onChange={(e) => setSelectedAcademy(e.target.value)}
              className="mt-1 block w-full rounded-md border-gray shadow-sm focus:border-primary focus:ring-primary sm:text-sm"
            >
              <option value="all">Todas las academias</option>
              {academies.map(academy => (
                <option key={academy.id} value={academy.id}>
                  {academy.name}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label className="block text-sm font-medium text-navy">Fecha Inicio</label>
            <input
              type="date"
              value={startDate}
              onChange={(e) => setStartDate(e.target.value)}
              className="mt-1 block w-full rounded-md border-gray shadow-sm focus:border-primary focus:ring-primary sm:text-sm"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-navy">Fecha Fin</label>
            <input
              type="date"
              value={endDate}
              onChange={(e) => setEndDate(e.target.value)}
              className="mt-1 block w-full rounded-md border-gray shadow-sm focus:border-primary focus:ring-primary sm:text-sm"
            />
          </div>
        </div>

        <div className="mt-6 flex justify-end">
          <Button
            onClick={handleExport}
            icon={Download}
          >
            Exportar Reporte
          </Button>
        </div>
      </div>
    </div>
  );
}