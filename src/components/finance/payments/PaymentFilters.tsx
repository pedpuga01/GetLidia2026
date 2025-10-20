import React from 'react';
import { Search } from 'lucide-react';
import { Input } from '@/shared/components/ui/Input';
import { PaymentStatus } from '@/types/payment';

type PaymentFiltersProps = {
  status: PaymentStatus | 'all';
  onStatusChange: (status: PaymentStatus | 'all') => void;
  searchTerm: string;
  onSearchChange: (term: string) => void;
};

export function PaymentFilters({
  status,
  onStatusChange,
  searchTerm,
  onSearchChange
}: PaymentFiltersProps) {
  return (
    <div className="flex flex-col sm:flex-row gap-4">
      <div className="flex-1">
        <div className="relative">
          <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
            <Search className="h-5 w-5 text-gray" />
          </div>
          <Input
            value={searchTerm}
            onChange={(e) => onSearchChange(e.target.value)}
            placeholder="Buscar pagos..."
            className="pl-10"
          />
        </div>
      </div>
      <div className="w-48">
        <select
          value={status}
          onChange={(e) => onStatusChange(e.target.value as PaymentStatus | 'all')}
          className="block w-full rounded-md border-gray shadow-sm focus:border-primary focus:ring-primary sm:text-sm"
        >
          <option value="all">Todos los estados</option>
          <option value="paid">Pagados</option>
          <option value="pending">Pendientes</option>
          <option value="overdue">Vencidos</option>
          <option value="cancelled">Cancelados</option>
        </select>
      </div>
    </div>
  );
}