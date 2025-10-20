import React, { useState, useEffect } from 'react';
import { Plus } from 'lucide-react';
import { usePlanStore } from '@/superadmin/stores/usePlanStore';
import { PlanCard } from '@/superadmin/components/pricing/PlanCard';
import { PlanForm } from '@/superadmin/components/pricing/PlanForm';
import { Button } from '@/shared/components/ui/Button';
import { useToast } from '@/shared/hooks/useToast';

export function PricingPage() {
  const [showForm, setShowForm] = useState(false);
  const [editingPlan, setEditingPlan] = useState<any>(null);
  const { plans, fetchPlans, createPlan, updatePlan, togglePlanStatus } = usePlanStore();
  const toast = useToast();

  useEffect(() => {
    fetchPlans();
  }, [fetchPlans]);

  const handleSubmit = async (data: any) => {
    try {
      if (editingPlan) {
        await updatePlan(editingPlan.id, data);
        toast.success({
          title: 'Plan actualizado',
          message: 'El plan se ha actualizado correctamente'
        });
      } else {
        await createPlan(data);
        toast.success({
          title: 'Plan creado',
          message: 'El plan se ha creado correctamente'
        });
      }
      setShowForm(false);
      setEditingPlan(null);
    } catch (error) {
      toast.error({
        title: 'Error',
        message: (error as Error).message
      });
    }
  };

  const handleEdit = (plan: any) => {
    setEditingPlan(plan);
    setShowForm(true);
  };

  const handleToggleStatus = async (id: string) => {
    try {
      await togglePlanStatus(id);
      toast.success({
        title: 'Estado actualizado',
        message: 'El estado del plan se ha actualizado correctamente'
      });
    } catch (error) {
      toast.error({
        title: 'Error',
        message: (error as Error).message
      });
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-3xl font-bold text-navy">Planes y Precios</h1>
        <Button
          onClick={() => {
            setEditingPlan(null);
            setShowForm(true);
          }}
          icon={Plus}
        >
          Nuevo Plan
        </Button>
      </div>

      {showForm ? (
        <div className="bg-white shadow-sm rounded-lg p-6">
          <PlanForm
            initialData={editingPlan}
            onSubmit={handleSubmit}
            onCancel={() => {
              setShowForm(false);
              setEditingPlan(null);
            }}
          />
        </div>
      ) : (
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {plans.map((plan) => (
            <PlanCard
              key={plan.id}
              plan={plan}
              onEdit={() => handleEdit(plan)}
              onToggleStatus={() => handleToggleStatus(plan.id)}
            />
          ))}
        </div>
      )}
    </div>
  );
}