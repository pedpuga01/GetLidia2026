import React from 'react';

type StudentFiltersProps = {
  status: string;
  onStatusChange: (status: string) => void;
};

export function StudentFilters({ status, onStatusChange }: StudentFiltersProps) {
  return (
    <select
      value={status}
      onChange={(e) => onStatusChange(e.target.value)}
      className="mt-1 block w-full rounded-md border-gray-300 py-2 pl-3 pr-10 text-base focus:border-indigo-500 focus:outline-none focus:ring-indigo-500 sm:text-sm"
    >
      <option value="all">Todos los estados</option>
      <option value="active">Activos</option>
      <option value="inactive">Inactivos</option>
    </select>
  );
}