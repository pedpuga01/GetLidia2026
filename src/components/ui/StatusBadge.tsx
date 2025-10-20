import React from 'react';

type StatusBadgeProps = {
  status: 'active' | 'inactive';
  labels?: {
    active: string;
    inactive: string;
  };
};

export function StatusBadge({ 
  status, 
  labels = { active: 'Activo', inactive: 'Inactivo' } 
}: StatusBadgeProps) {
  return (
    <span className={`px-2 inline-flex text-xs leading-5 font-semibold rounded-full ${
      status === 'active' 
        ? 'bg-green-100 text-green-800' 
        : 'bg-red-100 text-red-800'
    }`}>
      {status === 'active' ? labels.active : labels.inactive}
    </span>
  );
}