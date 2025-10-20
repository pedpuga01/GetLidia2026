import React, { useState } from 'react';
import { Bell } from 'lucide-react';
import { usePaymentStore } from '@/stores/usePaymentStore';
import { formatCurrency } from '@/shared/utils/currency';
import { formatDate } from '@/shared/utils/date';

export function NotificationBell() {
  const [isOpen, setIsOpen] = useState(false);
  const { payments } = usePaymentStore();
  
  const pendingPayments = payments.filter(p => p.status === 'pending');
  const overduePayments = payments.filter(p => p.status === 'overdue');
  const unreadCount = pendingPayments.length + overduePayments.length;

  return (
    <div className="relative">
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="relative p-2 text-light hover:bg-navy-light rounded-full focus:outline-none focus:ring-2 focus:ring-primary"
      >
        <Bell className="h-6 w-6" />
        {unreadCount > 0 && (
          <span className="absolute top-0 right-0 block h-4 w-4 rounded-full bg-primary text-xs text-white flex items-center justify-center transform translate-x-1 -translate-y-1">
            {unreadCount}
          </span>
        )}
      </button>

      {isOpen && (
        <div className="absolute right-0 mt-2 w-96 bg-white rounded-lg shadow-lg ring-1 ring-black ring-opacity-5 z-50">
          <div className="p-4">
            <h3 className="text-lg font-medium text-navy">Notificaciones</h3>
            
            {unreadCount === 0 ? (
              <p className="mt-2 text-gray text-sm">No hay notificaciones pendientes</p>
            ) : (
              <div className="mt-2 space-y-4">
                {overduePayments.length > 0 && (
                  <div className="space-y-2">
                    <h4 className="text-sm font-medium text-primary">Pagos Vencidos</h4>
                    {overduePayments.map(payment => (
                      <div key={payment.id} className="bg-light p-3 rounded-md">
                        <div className="flex justify-between">
                          <span className="text-sm font-medium text-navy">{payment.studentId}</span>
                          <span className="text-sm font-bold text-primary">{formatCurrency(payment.amount)}</span>
                        </div>
                        <p className="text-xs text-gray mt-1">Vencimiento: {formatDate(payment.dueDate)}</p>
                      </div>
                    ))}
                  </div>
                )}

                {pendingPayments.length > 0 && (
                  <div className="space-y-2">
                    <h4 className="text-sm font-medium text-navy">Pagos Pendientes</h4>
                    {pendingPayments.map(payment => (
                      <div key={payment.id} className="bg-light p-3 rounded-md">
                        <div className="flex justify-between">
                          <span className="text-sm font-medium text-navy">{payment.studentId}</span>
                          <span className="text-sm font-medium text-navy">{formatCurrency(payment.amount)}</span>
                        </div>
                        <p className="text-xs text-gray mt-1">Vencimiento: {formatDate(payment.dueDate)}</p>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}