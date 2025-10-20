import React from 'react';
import { useLocation } from 'react-router-dom';
import { SidebarItem } from './navigation/SidebarItem';
import { SidebarGroup } from './navigation/SidebarGroup';
import { 
  Home, Users, BookOpen, Calendar,
  DollarSign, Settings, Music,
  List, TrendingUp, Mic2
} from 'lucide-react';

export function Sidebar() {
  const location = useLocation();

  return (
    <div className="flex flex-col w-64 bg-navy border-r border-navy-light">
      <div className="flex-1 flex flex-col pt-5 pb-4 overflow-y-auto">
        <div className="flex items-center flex-shrink-0 px-4 mb-6">
          <h1 className="text-2xl font-bold text-light">Lidia</h1>
        </div>
        <nav className="flex-1 px-3 space-y-4">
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