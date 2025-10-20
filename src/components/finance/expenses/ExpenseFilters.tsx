import React from 'react';
import { ExpenseCategory } from '@/types/finance';

type ExpenseFiltersProps = {
  category: ExpenseCategory | 'all';
  onCategoryChange: (category: ExpenseCategory | 'all') => void;
};

export function ExpenseFilters({ category, onCategoryChange }: ExpenseFiltersProps) {
  return (
    <div className="flex items-center space-x-4">
      <select
        value={category}
        onChange={(e) => onCategoryChange(e.target.value as ExpenseCategory | 'all')}
        className="mt-1 block w-full rounded-md border-gray-300 py-2 pl-3 pr-10 text-base focus:border-indigo-500 focus:outline-none focus:ring-indigo-500 sm:text-sm"
      >
        <option value="all">Todas las categorías</option>
        <option value="salaries">Sueldos</option>
        <option value="rent">Arriendo</option>
        <option value="utilities">Servicios Básicos</option>
        <option value="supplies">Materiales</option>
        <option value="marketing">Marketing</option>
        <option value="other">Otros</option>
      </select>
    </div>
  );
}