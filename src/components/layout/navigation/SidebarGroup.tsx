import React, { useState } from 'react';
import { ChevronDown } from 'lucide-react';
import { LucideIcon } from 'lucide-react';
import { SidebarItem } from './SidebarItem';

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
        className="w-full flex items-center px-4 py-2 text-sm font-medium text-gray-300 hover:bg-gray-700 hover:text-white rounded-md"
      >
        <Icon className="mr-3 h-5 w-5" />
        <span className="flex-1 text-left">{name}</span>
        <ChevronDown 
          className={`h-5 w-5 transform transition-transform ${
            isOpen ? 'rotate-180' : ''
          }`} 
        />
      </button>
      {isOpen && (
        <div className="ml-8 space-y-1">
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