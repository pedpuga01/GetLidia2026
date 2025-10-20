import React from 'react';
import { Outlet } from 'react-router-dom';
import { Sidebar } from './Sidebar';
import { UserMenu } from './UserMenu';

export function AdminLayout() {
  return (
    <div className="flex h-screen">
      <Sidebar />
      <div className="flex-1 flex flex-col">
        <header className="bg-navy px-8 py-4">
          <div className="flex justify-end">
            <UserMenu />
          </div>
        </header>
        <main className="flex-1 overflow-y-auto bg-light p-8">
          <Outlet />
        </main>
      </div>
    </div>
  );
}