import React from 'react';
import { Outlet } from 'react-router-dom';
import { SuperAdminSidebar } from './SuperAdminSidebar';
import { UserMenu } from './UserMenu';

export function SuperAdminLayout() {
  return (
    <div className="flex h-screen">
      <SuperAdminSidebar />
      <div className="flex-1 flex flex-col">
        <header className="bg-gray-900 px-8 py-4">
          <div className="flex justify-end">
            <UserMenu />
          </div>
        </header>
        <main className="flex-1 overflow-y-auto bg-gray-100 p-8">
          <Outlet />
        </main>
      </div>
    </div>
  );
}