import React from 'react';
import { Search } from 'lucide-react';
import { Input } from '@/shared/components/ui/Input';

type AcademyFiltersProps = {
  search: string;
  onSearchChange: (value: string) => void;
  status: string;
  onStatusChange: (value: string) => void;
};

export function AcademyFilters({ search, onSearchChange, status, onStatusChange }: AcademyFiltersProps) {
  return (
    <div className="flex flex-col sm:flex-row gap-4">
      <div className="flex-1">
        <div className="relative">
          <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
            <Search className="h-5 w-5 text-gray" />
          </div>
          <Input
            value={search}
            onChange={(e) => onSearchChange(e.target.value)}
            placeholder="Buscar academias..."
            className="pl-10"
          />
        </div>
      </div>
      <div className="w-48">
        <select
          value={status}
          onChange={(e) => onStatusChange(e.target.value)}
          className="block w-full rounded-md border-gray shadow-sm focus:border-primary focus:ring-primary sm:text-sm"
        >
          <option value="all">Todos los estados</option>
          <option value="active">Activas</option>
          <option value="inactive">Inactivas</option>
        </select>
      </div>
    </div>
  );
}