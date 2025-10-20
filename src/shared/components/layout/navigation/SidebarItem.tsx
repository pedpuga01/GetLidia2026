import React from 'react';
import { Link } from 'react-router-dom';
import { LucideIcon } from 'lucide-react';
import { cn } from '@/shared/utils/cn';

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
      className={cn(
        'flex items-center px-4 py-3 text-sm font-medium rounded-md transition-colors duration-200',
        isActive 
          ? 'bg-primary text-light shadow-sm' 
          : 'text-light hover:bg-navy-light hover:text-light'
      )}
    >
      <Icon className="mr-3 h-5 w-5" />
      {name}
    </Link>
  );
}