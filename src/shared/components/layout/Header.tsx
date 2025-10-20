import React from 'react';
import { UserMenu } from './UserMenu';
import { NotificationBell } from '../notifications/NotificationBell';

export function Header() {
  return (
    <header className="bg-navy px-8 py-4">
      <div className="flex items-center justify-end gap-4">
        <NotificationBell />
        <UserMenu />
      </div>
    </header>
  );
}