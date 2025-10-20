import React, { useState } from 'react';
import { Plus } from 'lucide-react';
import { RoleList } from './RoleList';
import { RoleForm } from './RoleForm';

export function RolesManager() {
  const [showForm, setShowForm] = useState(false);

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-lg font-medium text-gray-900">Roles y Permisos</h2>
          <p className="mt-1 text-sm text-gray-500">
            Gestiona los roles y permisos de los usuarios del sistema
          </p>
        </div>
        <button
          onClick={() => setShowForm(true)}
          className="inline-flex items-center px-4 py-2 border border-transparent shadow-sm text-sm font-medium rounded-md text-white bg-indigo-600 hover:bg-indigo-700"
        >
          <Plus className="-ml-1 mr-2 h-5 w-5" />
          Nuevo Rol
        </button>
      </div>

      {showForm ? (
        <div className="bg-white shadow sm:rounded-lg p-6">
          <RoleForm />
        </div>
      ) : (
        <RoleList />
      )}
    </div>
  );
}