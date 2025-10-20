import React from 'react';
import { useLocation } from 'react-router-dom';
import { 
  Home, Users, BookOpen, Calendar,
  DollarSign, Settings, Music,
  List, TrendingUp, Mic2,
  GraduationCap, LayoutGrid
} from 'lucide-react';
import { SidebarItem } from './navigation/SidebarItem';
import { SidebarGroup } from './navigation/SidebarGroup';

export function AdminSidebar() {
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
            href="/admin"
            icon={Home}
            isActive={location.pathname === '/admin'}
          />
          <SidebarItem
            name="Alumnos"
            href="/admin/students"
            icon={Users}
            isActive={location.pathname.startsWith('/admin/students')}
          />
          <SidebarItem
            name="Profesores"
            href="/admin/teachers"
            icon={BookOpen}
            isActive={location.pathname.startsWith('/admin/teachers')}
          />
          <SidebarItem
            name="Cursos"
            href="/admin/courses"
            icon={GraduationCap}
            isActive={location.pathname.startsWith('/admin/courses')}
          />
          <SidebarItem
            name="Salas"
            href="/admin/rooms"
            icon={LayoutGrid}
            isActive={location.pathname.startsWith('/admin/rooms')}
          />
          <SidebarItem
            name="Calendario"
            href="/admin/calendar"
            icon={Calendar}
            isActive={location.pathname.startsWith('/admin/calendar')}
          />
          <SidebarGroup
            name="Programa de Estilos"
            icon={Music}
            children={[
              { name: 'Gestión de Estilos', href: '/admin/styles', icon: List },
              { name: 'Progreso de Alumnos', href: '/admin/styles/progress', icon: TrendingUp },
              { name: 'Grabaciones', href: '/admin/styles/recordings', icon: Mic2 },
            ]}
          />
          <SidebarItem
            name="Finanzas"
            href="/admin/finance"
            icon={DollarSign}
            isActive={location.pathname.startsWith('/admin/finance')}
          />
          <SidebarItem
            name="Configuración"
            href="/admin/settings"
            icon={Settings}
            isActive={location.pathname.startsWith('/admin/settings')}
          />
        </nav>
      </div>
    </div>
  );
}