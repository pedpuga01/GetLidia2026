import React from 'react';
import { useLocation } from 'react-router-dom';
import { 
  Home, 
  Users, 
  BookOpen, 
  Calendar,
  DollarSign,
  Settings,
  Music,
  List,
  TrendingUp,
  Mic2
} from 'lucide-react';
import { SidebarItem } from './navigation/SidebarItem';
import { SidebarGroup } from './navigation/SidebarGroup';

export function Sidebar() {
  const location = useLocation();

  return (
    <div className="flex flex-col w-64 bg-gray-900">
      <div className="flex-1 flex flex-col pt-5 pb-4 overflow-y-auto">
        <div className="flex items-center flex-shrink-0 px-4">
          <h1 className="text-xl font-bold text-white">Academia</h1>
        </div>
        <nav className="mt-5 flex-1 px-2 space-y-1">
          <SidebarItem
            name="Dashboard"
            href="/"
            icon={Home}
            isActive={location.pathname === '/'}
          />
          <SidebarItem
            name="Alumnos"
            href="/students"
            icon={Users}
            isActive={location.pathname.startsWith('/students')}
          />
          <SidebarItem
            name="Profesores"
            href="/teachers"
            icon={BookOpen}
            isActive={location.pathname.startsWith('/teachers')}
          />
          <SidebarItem
            name="Calendario"
            href="/calendar"
            icon={Calendar}
            isActive={location.pathname.startsWith('/calendar')}
          />
          <SidebarGroup
            name="Programa de Estilos"
            icon={Music}
            children={[
              { name: 'Gestión de Estilos', href: '/styles', icon: List },
              { name: 'Progreso de Alumnos', href: '/styles/progress', icon: TrendingUp },
              { name: 'Grabaciones', href: '/styles/recordings', icon: Mic2 },
            ]}
          />
          <SidebarItem
            name="Finanzas"
            href="/finance"
            icon={DollarSign}
            isActive={location.pathname.startsWith('/finance')}
          />
          <SidebarItem
            name="Configuración"
            href="/settings"
            icon={Settings}
            isActive={location.pathname.startsWith('/settings')}
          />
        </nav>
      </div>
    </div>
  );
}