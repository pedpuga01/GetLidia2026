import React from 'react';
import { useNavigate } from 'react-router-dom';
import { Plus } from 'lucide-react';
import { ProjectionList } from '@/components/finance/projections/ProjectionList';
import { ProjectionStats } from '@/components/finance/projections/ProjectionStats';
import { useFinanceStore } from '@/stores/useFinanceStore';

export function ProjectionsPage() {
  const navigate = useNavigate();
  const { projections } = useFinanceStore();

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-3xl font-bold text-gray-900">Proyecciones Financieras</h1>
        <button
          onClick={() => navigate('/finance/projections/new')}
          className="inline-flex items-center px-4 py-2 border border-transparent shadow-sm text-sm font-medium rounded-md text-white bg-indigo-600 hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500"
        >
          <Plus className="-ml-1 mr-2 h-5 w-5" />
          Nueva Proyección
        </button>
      </div>

      <ProjectionStats projections={projections} />

      <div className="bg-white shadow rounded-lg">
        <div className="px-4 py-5 sm:p-6">
          <ProjectionList projections={projections} />
        </div>
      </div>
    </div>
  );
}