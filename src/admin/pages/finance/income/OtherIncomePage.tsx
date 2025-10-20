import React, { useState } from 'react';
import { Plus } from 'lucide-react';
import { OtherIncomeList } from '@/components/finance/income/OtherIncomeList';
import { OtherIncomeForm } from '@/components/finance/income/OtherIncomeForm';
import { Modal } from '@/components/ui/Modal/Modal';
import { useFinanceStore } from '@/stores/useFinanceStore';
import { Button } from '@/components/ui/Button';
import { useToast } from '@/shared/hooks/useToast';
import { OtherIncome } from '@/types/finance';

export function OtherIncomePage() {
  const [showForm, setShowForm] = useState(false);
  const [editingIncome, setEditingIncome] = useState<OtherIncome | null>(null);
  const { otherIncomes, addOtherIncome, updateOtherIncome, deleteOtherIncome } = useFinanceStore();
  const toast = useToast();

  const handleSubmit = async (data: any) => {
    try {
      if (editingIncome) {
        await updateOtherIncome(editingIncome.id, data);
        toast.success({
          title: 'Ingreso actualizado',
          message: 'El ingreso se ha actualizado correctamente'
        });
      } else {
        await addOtherIncome(data);
        toast.success({
          title: 'Ingreso registrado',
          message: 'El ingreso se ha registrado correctamente'
        });
      }
      setShowForm(false);
      setEditingIncome(null);
    } catch (error) {
      toast.error({
        title: 'Error',
        message: (error as Error).message
      });
    }
  };

  const handleDelete = async (id: string) => {
    if (window.confirm('¿Está seguro de eliminar este ingreso?')) {
      try {
        await deleteOtherIncome(id);
        toast.success({
          title: 'Ingreso eliminado',
          message: 'El ingreso se ha eliminado correctamente'
        });
      } catch (error) {
        toast.error({
          title: 'Error',
          message: 'No se pudo eliminar el ingreso'
        });
      }
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-3xl font-bold text-navy">Otros Ingresos</h1>
        <Button
          onClick={() => {
            setEditingIncome(null);
            setShowForm(true);
          }}
          icon={Plus}
        >
          Nuevo Ingreso
        </Button>
      </div>

      <div className="bg-white shadow-sm rounded-lg">
        <div className="p-6">
          <OtherIncomeList
            incomes={otherIncomes}
            onEdit={(income) => {
              setEditingIncome(income);
              setShowForm(true);
            }}
            onDelete={(id) => handleDelete(id)}
          />
        </div>
      </div>

      <Modal
        isOpen={showForm}
        onClose={() => {
          setShowForm(false);
          setEditingIncome(null);
        }}
      >
        <Modal.Header>
          {editingIncome ? 'Editar Ingreso' : 'Nuevo Ingreso'}
        </Modal.Header>
        <Modal.Body>
          <OtherIncomeForm
            income={editingIncome}
            onSubmit={handleSubmit}
            onCancel={() => {
              setShowForm(false);
              setEditingIncome(null);
            }}
          />
        </Modal.Body>
      </Modal>
    </div>
  );
}