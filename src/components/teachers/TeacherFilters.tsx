import React from 'react';

type TeacherFiltersProps = {
  status: string;
  onStatusChange: (status: string) => void;
};

export function TeacherFilters({ status, onStatusChange }: TeacherFiltersProps) {
  return (
    <div className="flex items-center space-x-4">
      <select
        value={status}
        onChange={(e) => onStatusChange(e.target.value)}
        className="mt-1 block w-full rounded-md border-gray-300 py-2 pl-3 pr-10 text-base focus:border-indigo-500 focus:outline-none focus:ring-indigo-500 sm:text-sm"
      >
        <option value="all">Todos los profesores</option>
        <option value="active">Profesores Activos</option>
        <option value="inactive">Profesores Inactivos</option>
      </select>
    </div>
  );
}