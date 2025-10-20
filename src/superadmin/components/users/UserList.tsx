import React from 'react';
import { Eye, Pencil, Trash2 } from 'lucide-react';
import { formatDate } from '@/shared/utils/date';
import { Button } from '@/shared/components/ui/Button';

type User = {
  id: string;
  email: string;
  role: string;
  isActive: boolean;
  createdAt: string;
};

type UserListProps = {
  users: User[];
  onView: (id: string) => void;
  onEdit: (id: string) => void;
  onDelete: (id: string) => void;
};

export function UserList({ users, onView, onEdit, onDelete }: UserListProps) {
  return (
    <div className="overflow-x-auto">
      <table className="min-w-full divide-y divide-gray">
        <thead className="bg-light">
          <tr>
            <th className="px-6 py-3 text-left text-xs font-medium text-gray uppercase tracking-wider">
              Usuario
            </th>
            <th className="px-6 py-3 text-left text-xs font-medium text-gray uppercase tracking-wider">
              Rol
            </th>
            <th className="px-6 py-3 text-left text-xs font-medium text-gray uppercase tracking-wider">
              Estado
            </th>
            <th className="px-6 py-3 text-left text-xs font-medium text-gray uppercase tracking-wider">
              Fecha Registro
            </th>
            <th className="px-6 py-3 text-left text-xs font-medium text-gray uppercase tracking-wider">
              Acciones
            </th>
          </tr>
        </thead>
        <tbody className="bg-white divide-y divide-gray">
          {users.map((user) => (
            <tr key={user.id}>
              <td className="px-6 py-4 whitespace-nowrap">
                <div className="text-sm font-medium text-navy">{user.email}</div>
              </td>
              <td className="px-6 py-4 whitespace-nowrap">
                <div className="text-sm text-navy">{user.role}</div>
              </td>
              <td className="px-6 py-4 whitespace-nowrap">
                <span className={`px-2 inline-flex text-xs leading-5 font-semibold rounded-full ${
                  user.isActive ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800'
                }`}>
                  {user.isActive ? 'Activo' : 'Inactivo'}
                </span>
              </td>
              <td className="px-6 py-4 whitespace-nowrap text-sm text-gray">
                {formatDate(user.createdAt)}
              </td>
              <td className="px-6 py-4 whitespace-nowrap text-sm font-medium">
                <div className="flex space-x-3">
                  <Button
                    variant="ghost"
                    onClick={() => onView(user.id)}
                    icon={Eye}
                  >
                    Ver
                  </Button>
                  <Button
                    variant="ghost"
                    onClick={() => onEdit(user.id)}
                    icon={Pencil}
                  >
                    Editar
                  </Button>
                  <Button
                    variant="ghost"
                    onClick={() => onDelete(user.id)}
                    icon={Trash2}
                    className="text-primary hover:text-primary-dark"
                  >
                    Eliminar
                  </Button>
                </div>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}