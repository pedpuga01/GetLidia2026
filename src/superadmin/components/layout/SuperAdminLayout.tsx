import React from 'react';
import { Outlet } from 'react-router-dom';
import { SuperAdminSidebar } from './SuperAdminSidebar';
import { Header } from '@/shared/components/layout/Header';

export function SuperAdminLayout() {
  return (
    <div className="flex h-screen">
      <SuperAdminSidebar />
      <div className="flex-1 flex flex-col">
        <Header />
        <main className="flex-1 overflow-y-auto bg-light p-8">
          <Outlet />
        </main>
      </div>
    </div>
  );
}