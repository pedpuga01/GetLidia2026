import React, { useState } from 'react';
import { ChevronDown } from 'lucide-react';
import { LucideIcon } from 'lucide-react';
import { SidebarItem } from './SidebarItem';
import { cn } from '@/shared/utils/cn';

type NavItem = {
  name: string;
  href: string;
  icon: LucideIcon;
};

type SidebarGroupProps = {
  name: string;
  icon: LucideIcon;
  children: NavItem[];
};

export function SidebarGroup({ name, icon: Icon, children }: SidebarGroupProps) {
  const [isOpen, setIsOpen] = useState(true);

  return (
    <div>
      <button
        onClick={() => setIsOpen(!isOpen)}
        className={cn(
          'w-full flex items-center px-4 py-3 text-sm font-medium rounded-md',
          'text-light hover:bg-navy-light transition-colors duration-200'
        )}
      >
        <Icon className="mr-3 h-5 w-5" />
        <span className="flex-1 text-left">{name}</span>
        <ChevronDown 
          className={cn(
            'h-5 w-5 transform transition-transform duration-200',
            isOpen ? 'rotate-180' : ''
          )}
        />
      </button>
      {isOpen && (
        <div className="mt-2 ml-4 space-y-2 border-l-2 border-navy-light pl-4">
          {children.map((item) => (
            <SidebarItem
              key={item.href}
              name={item.name}
              href={item.href}
              icon={item.icon}
            />
          ))}
        </div>
      )}
    </div>
  );
}