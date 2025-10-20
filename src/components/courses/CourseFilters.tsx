import React from 'react';

type CourseFiltersProps = {
  status: string;
  onStatusChange: (status: string) => void;
};

export function CourseFilters({ status, onStatusChange }: CourseFiltersProps) {
  return (
    <div className="flex items-center space-x-4">
      <select
        value={status}
        onChange={(e) => onStatusChange(e.target.value)}
        className="mt-1 block w-full rounded-md border-gray-300 py-2 pl-3 pr-10 text-base focus:border-indigo-500 focus:outline-none focus:ring-indigo-500 sm:text-sm"
      >
        <option value="all">Todos los cursos</option>
        <option value="active">Cursos Activos</option>
        <option value="inactive">Cursos Inactivos</option>
      </select>
    </div>
  );
}