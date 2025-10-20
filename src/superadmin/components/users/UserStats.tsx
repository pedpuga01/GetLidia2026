import React from 'react';
import { Users, UserCheck, UserX, Shield } from 'lucide-react';

type UserStatsProps = {
  users: any[];
};

export function UserStats({ users }: UserStatsProps) {
  const activeUsers = users.filter(u => u.isActive).length;
  const superadmins = users.filter(u => u.role === 'superadmin').length;
  const supportUsers = users.filter(u => u.role === 'support').length;

  return (
    <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
      <div className="bg-white rounded-lg shadow-sm p-6">
        <div className="flex items-center gap-4">
          <div className="rounded-full bg-light p-3">
            <Users className="h-6 w-6 text-primary" />
          </div>
          <div>
            <p className="text-sm font-medium text-gray">Total Usuarios</p>
            <p className="text-2xl font-semibold text-navy">{users.length}</p>
          </div>
        </div>
      </div>

      <div className="bg-white rounded-lg shadow-sm p-6">
        <div className="flex items-center gap-4">
          <div className="rounded-full bg-light p-3">
            <UserCheck className="h-6 w-6 text-primary" />
          </div>
          <div>
            <p className="text-sm font-medium text-gray">Usuarios Activos</p>
            <p className="text-2xl font-semibold text-navy">{activeUsers}</p>
          </div>
        </div>
      </div>

      <div className="bg-white rounded-lg shadow-sm p-6">
        <div className="flex items-center gap-4">
          <div className="rounded-full bg-light p-3">
            <Shield className="h-6 w-6 text-primary" />
          </div>
          <div>
            <p className="text-sm font-medium text-gray">Superadmins</p>
            <p className="text-2xl font-semibold text-navy">{superadmins}</p>
          </div>
        </div>
      </div>

      <div className="bg-white rounded-lg shadow-sm p-6">
        <div className="flex items-center gap-4">
          <div className="rounded-full bg-light p-3">
            <UserX className="h-6 w-6 text-primary" />
          </div>
          <div>
            <p className="text-sm font-medium text-gray">Soporte</p>
            <p className="text-2xl font-semibold text-navy">{supportUsers}</p>
          </div>
        </div>
      </div>
    </div>
  );
}