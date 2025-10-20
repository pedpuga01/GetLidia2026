import React from 'react';
import { Eye, Pencil, Trash2 } from 'lucide-react';
import { Payment } from '@/types/payment';
import { formatCurrency } from '@/shared/utils/currency';
import { formatDate } from '@/shared/utils/date';
import { Button } from '@/shared/components/ui/Button';

type PaymentListProps = {
  payments: Payment[];
  onEdit: (payment: Payment) => void;
  onDelete: (id: string) => void;
};

export function PaymentList({ payments, onEdit, onDelete }: PaymentListProps) {
  return (
    <div className="overflow-x-auto">
      <table className="min-w-full divide-y divide-gray">
        <thead className="bg-light">
          <tr>
            <th className="px-6 py-3 text-left text-xs font-medium text-gray uppercase tracking-wider">
              Estudiante
            </th>
            <th className="px-6 py-3 text-left text-xs font-medium text-gray uppercase tracking-wider">
              Curso
            </th>
            <th className="px-6 py-3 text-left text-xs font-medium text-gray uppercase tracking-wider">
              Monto
            </th>
            <th className="px-6 py-3 text-left text-xs font-medium text-gray uppercase tracking-wider">
              Estado
            </th>
            <th className="px-6 py-3 text-left text-xs font-medium text-gray uppercase tracking-wider">
              Vencimiento
            </th>
            <th className="px-6 py-3 text-left text-xs font-medium text-gray uppercase tracking-wider">
              Acciones
            </th>
          </tr>
        </thead>
        <tbody className="bg-white divide-y divide-gray">
          {payments.map((payment) => (
            <tr key={payment.id}>
              <td className="px-6 py-4 whitespace-nowrap">
                <div className="text-sm font-medium text-navy">
                  {payment.studentId}
                </div>
              </td>
              <td className="px-6 py-4 whitespace-nowrap">
                <div className="text-sm text-navy">{payment.courseId}</div>
              </td>
              <td className="px-6 py-4 whitespace-nowrap text-sm text-navy">
                {formatCurrency(payment.amount)}
              </td>
              <td className="px-6 py-4 whitespace-nowrap">
                <span className={`px-2 inline-flex text-xs leading-5 font-semibold rounded-full ${
                  payment.status === 'paid' ? 'bg-green-100 text-green-800' :
                  payment.status === 'pending' ? 'bg-yellow-100 text-yellow-800' :
                  payment.status === 'overdue' ? 'bg-red-100 text-red-800' :
                  'bg-gray-100 text-gray-800'
                }`}>
                  {payment.status === 'paid' ? 'Pagado' :
                   payment.status === 'pending' ? 'Pendiente' :
                   payment.status === 'overdue' ? 'Vencido' :
                   'Cancelado'}
                </span>
              </td>
              <td className="px-6 py-4 whitespace-nowrap text-sm text-gray">
                {formatDate(payment.dueDate)}
              </td>
              <td className="px-6 py-4 whitespace-nowrap text-sm font-medium">
                <div className="flex space-x-3">
                  <Button
                    variant="ghost"
                    onClick={() => onEdit(payment)}
                    icon={Pencil}
                  >
                    Editar
                  </Button>
                  <Button
                    variant="ghost"
                    onClick={() => onDelete(payment.id)}
                    icon={Trash2}
                    className="text-primary hover:text-primary-dark"
                  >
                    Eliminar
                  </Button>
                </div>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}