import React from 'react';
import { Link } from 'react-router-dom';
import { LucideIcon } from 'lucide-react';

type SidebarItemProps = {
  name: string;
  href: string;
  icon: LucideIcon;
  isActive?: boolean;
};

export function SidebarItem({ name, href, icon: Icon, isActive }: SidebarItemProps) {
  return (
    <Link
      to={href}
      className={`flex items-center px-4 py-2 text-sm font-medium rounded-md ${
        isActive 
          ? 'bg-gray-800 text-white' 
          : 'text-gray-300 hover:bg-gray-700 hover:text-white'
      }`}
    >
      <Icon className="mr-3 h-5 w-5" />
      {name}
    </Link>
  );
}