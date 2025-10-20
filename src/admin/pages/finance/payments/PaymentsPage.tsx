import React, { useState } from 'react';
import { Plus } from 'lucide-react';
import { PaymentList } from '@/components/finance/payments/PaymentList';
import { PaymentStats } from '@/components/finance/payments/PaymentStats';
import { PaymentFilters } from '@/components/finance/payments/PaymentFilters';
import { PaymentForm } from '@/components/finance/payments/PaymentForm';
import { Modal } from '@/components/ui/Modal/Modal';
import { usePaymentStore } from '@/stores/usePaymentStore';
import { Button } from '@/components/ui/Button';
import { useToast } from '@/shared/hooks/useToast';
import { Payment, PaymentStatus } from '@/types/payment';

export function PaymentsPage() {
  const [showForm, setShowForm] = useState(false);
  const [editingPayment, setEditingPayment] = useState<Payment | null>(null);
  const [status, setStatus] = useState<PaymentStatus | 'all'>('all');
  const [searchTerm, setSearchTerm] = useState('');
  
  const { payments, createPayment, updatePayment, deletePayment } = usePaymentStore();
  const toast = useToast();

  const filteredPayments = payments.filter(payment => {
    const matchesStatus = status === 'all' ? true : payment.status === status;
    const matchesSearch = searchTerm === '' ? true : 
      payment.studentId.toLowerCase().includes(searchTerm.toLowerCase());
    return matchesStatus && matchesSearch;
  });

  const handleSubmit = async (data: any) => {
    try {
      if (editingPayment) {
        await updatePayment(editingPayment.id, data);
        toast.success({
          title: 'Pago actualizado',
          message: 'El pago se ha actualizado correctamente'
        });
      } else {
        await createPayment(data);
        toast.success({
          title: 'Pago registrado',
          message: 'El pago se ha registrado correctamente'
        });
      }
      setShowForm(false);
      setEditingPayment(null);
    } catch (error) {
      toast.error({
        title: 'Error',
        message: (error as Error).message
      });
    }
  };

  const handleDelete = async (id: string) => {
    if (window.confirm('¿Está seguro de eliminar este pago?')) {
      try {
        await deletePayment(id);
        toast.success({
          title: 'Pago eliminado',
          message: 'El pago se ha eliminado correctamente'
        });
      } catch (error) {
        toast.error({
          title: 'Error',
          message: 'No se pudo eliminar el pago'
        });
      }
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-3xl font-bold text-navy">Gestión de Pagos</h1>
        <Button
          onClick={() => {
            setEditingPayment(null);
            setShowForm(true);
          }}
          icon={Plus}
        >
          Nuevo Pago
        </Button>
      </div>

      <PaymentStats payments={payments} />

      <div className="bg-white shadow-sm rounded-lg">
        <div className="p-6">
          <PaymentFilters
            status={status}
            onStatusChange={setStatus}
            searchTerm={searchTerm}
            onSearch={setSearchTerm}
          />

          <div className="mt-6">
            <PaymentList
              payments={filteredPayments}
              onEdit={(payment) => {
                setEditingPayment(payment);
                setShowForm(true);
              }}
              onDelete={(id) => handleDelete(id)}
            />
          </div>
        </div>
      </div>

      <Modal
        isOpen={showForm}
        onClose={() => {
          setShowForm(false);
          setEditingPayment(null);
        }}
      >
        <Modal.Header>
          {editingPayment ? 'Editar Pago' : 'Nuevo Pago'}
        </Modal.Header>
        <Modal.Body>
          <PaymentForm
            initialData={editingPayment}
            onSubmit={handleSubmit}
            onCancel={() => {
              setShowForm(false);
              setEditingPayment(null);
            }}
          />
        </Modal.Body>
      </Modal>
    </div>
  );
}