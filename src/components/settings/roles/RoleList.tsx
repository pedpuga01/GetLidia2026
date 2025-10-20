import React from 'react';
import { Pencil, Trash2 } from 'lucide-react';

type Role = {
  id: string;
  name: string;
  usersCount: number;
};

const mockRoles: Role[] = [
  { id: '1', name: 'Administrador', usersCount: 1 },
  { id: '2', name: 'Asistente', usersCount: 2 },
  { id: '3', name: 'Profesor', usersCount: 5 },
];

export function RoleList() {
  return (
    <div className="overflow-hidden bg-white shadow sm:rounded-md">
      <ul role="list" className="divide-y divide-gray-200">
        {mockRoles.map((role) => (
          <li key={role.id}>
            <div className="flex items-center justify-between px-4 py-4 sm:px-6">
              <div>
                <h3 className="text-sm font-medium text-gray-900">{role.name}</h3>
                <p className="mt-1 text-sm text-gray-500">
                  {role.usersCount} usuario{role.usersCount !== 1 ? 's' : ''}
                </p>
              </div>
              <div className="flex space-x-3">
                <button className="text-gray-400 hover:text-gray-500">
                  <Pencil className="h-5 w-5" />
                </button>
                <button className="text-gray-400 hover:text-red-500">
                  <Trash2 className="h-5 w-5" />
                </button>
              </div>
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
}