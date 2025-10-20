import React from 'react';
import { ProjectionList } from '@/components/finance/projections/ProjectionList';
import { ProjectionStats } from '@/components/finance/projections/ProjectionStats';
import { useFinanceStore } from '@/stores/useFinanceStore';
import { Button } from '@/shared/components/ui/Button';
import { Plus } from 'lucide-react';

export function ProjectionsPage() {
  const { projections } = useFinanceStore();

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-3xl font-bold text-navy">Proyecciones Financieras</h1>
        <Button icon={Plus}>
          Nueva Proyección
        </Button>
      </div>

      <ProjectionStats projections={projections} />

      <div className="bg-white shadow-sm rounded-lg">
        <div className="p-6">
          <ProjectionList projections={projections} />
        </div>
      </div>
    </div>
  );
}