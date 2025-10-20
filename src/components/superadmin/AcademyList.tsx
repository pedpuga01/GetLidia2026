import React from 'react';
import { Eye, Pencil, Trash2 } from 'lucide-react';
import { Academy } from '@/types/academy';
import { formatDate } from '@/lib/dateUtils';
import { StatusBadge } from '@/components/ui/StatusBadge';

type AcademyListProps = {
  academies: Academy[];
};

export function AcademyList({ academies }: AcademyListProps) {
  return (
    <div className="bg-white shadow rounded-lg">
      <div className="px-4 py-5 sm:p-6">
        <div className="overflow-x-auto">
          <table className="min-w-full divide-y divide-gray-200">
            <thead className="bg-gray-50">
              <tr>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Academia
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Contacto
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Estado
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Contrato
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Acciones
                </th>
              </tr>
            </thead>
            <tbody className="bg-white divide-y divide-gray-200">
              {academies.map((academy) => (
                <tr key={academy.id}>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="text-sm font-medium text-gray-900">
                      {academy.name}
                    </div>
                    <div className="text-sm text-gray-500">
                      {academy.slug}
                    </div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="text-sm text-gray-900">
                      {academy.contactInfo.email}
                    </div>
                    <div className="text-sm text-gray-500">
                      {academy.contactInfo.phone}
                    </div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <StatusBadge 
                      status={academy.status === 'active' ? 'active' : 'inactive'}
                      labels={{
                        active: 'Activa',
                        inactive: academy.status === 'suspended' ? 'Suspendida' : 'Inactiva'
                      }}
                    />
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                    <div>Inicio: {formatDate(academy.contractStartDate)}</div>
                    {academy.contractEndDate && (
                      <div>Fin: {formatDate(academy.contractEndDate)}</div>
                    )}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm font-medium">
                    <div className="flex space-x-3">
                      <button className="text-gray-600 hover:text-gray-900">
                        <Eye className="h-5 w-5" />
                      </button>
                      <button className="text-indigo-600 hover:text-indigo-900">
                        <Pencil className="h-5 w-5" />
                      </button>
                      <button className="text-red-600 hover:text-red-900">
                        <Trash2 className="h-5 w-5" />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}