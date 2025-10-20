import React from 'react';
import { Plus } from 'lucide-react';
import { useUserStore } from '@/superadmin/stores/useUserStore';
import { UserList } from '@/superadmin/components/users/UserList';
import { Button } from '@/shared/components/ui/Button';

export function UsersPage() {
  const { users } = useUserStore();

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-3xl font-bold text-gray-900">Gestión de Usuarios</h1>
        <Button icon={Plus}>Nuevo Usuario</Button>
      </div>

      <div className="bg-white shadow rounded-lg">
        <div className="px-4 py-5 sm:p-6">
          <UserList users={users} />
        </div>
      </div>
    </div>
  );
}