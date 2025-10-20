import React from 'react';

type Permission = 'view' | 'edit';

type ModulePermission = {
  id: string;
  name: string;
  permission: Permission;
};

type Role = {
  id: string;
  name: string;
  permissions: ModulePermission[];
};

const modules = [
  { id: 'students', name: 'Alumnos' },
  { id: 'courses', name: 'Cursos' },
  { id: 'teachers', name: 'Profesores' },
  { id: 'payments', name: 'Pagos' },
  { id: 'expenses', name: 'Gastos' },
  { id: 'projections', name: 'Proyecciones' },
  { id: 'settings', name: 'Configuración' },
];

export function RoleForm() {
  return (
    <div className="space-y-6">
      <div>
        <label htmlFor="roleName" className="block text-sm font-medium text-gray-700">
          Nombre del Rol
        </label>
        <input
          type="text"
          name="roleName"
          id="roleName"
          className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-indigo-500 focus:ring-indigo-500 sm:text-sm"
          placeholder="ej: Asistente Administrativo"
        />
      </div>

      <div>
        <h3 className="text-sm font-medium text-gray-700 mb-4">Permisos por Módulo</h3>
        <div className="space-y-4">
          {modules.map(module => (
            <div key={module.id} className="flex items-center justify-between py-3 border-b border-gray-200">
              <div className="text-sm font-medium text-gray-900">{module.name}</div>
              <div>
                <select
                  name={`permission-${module.id}`}
                  className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-indigo-500 focus:ring-indigo-500 sm:text-sm"
                >
                  <option value="">Sin acceso</option>
                  <option value="view">Solo lectura</option>
                  <option value="edit">Lectura y escritura</option>
                </select>
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="flex justify-end space-x-3">
        <button
          type="button"
          className="px-4 py-2 text-sm font-medium text-gray-700 bg-white border border-gray-300 rounded-md shadow-sm hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500"
        >
          Cancelar
        </button>
        <button
          type="submit"
          className="inline-flex justify-center px-4 py-2 text-sm font-medium text-white bg-indigo-600 border border-transparent rounded-md shadow-sm hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500"
        >
          Guardar Rol
        </button>
      </div>
    </div>
  );
}