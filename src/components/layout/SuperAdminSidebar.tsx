import React from 'react';
import { useLocation } from 'react-router-dom';
import { 
  Home, 
  Building2,
  DollarSign,
  Settings,
  Users,
  BarChart
} from 'lucide-react';
import { SidebarItem } from './navigation/SidebarItem';

export function SuperAdminSidebar() {
  const location = useLocation();

  return (
    <div className="flex flex-col w-64 bg-gray-900">
      <div className="flex-1 flex flex-col pt-5 pb-4 overflow-y-auto">
        <div className="flex items-center flex-shrink-0 px-4">
          <h1 className="text-xl font-bold text-white">GetLidia</h1>
        </div>
        <nav className="mt-5 flex-1 px-2 space-y-1">
          <SidebarItem
            name="Dashboard"
            href="/superadmin"
            icon={Home}
            isActive={location.pathname === '/superadmin'}
          />
          <SidebarItem
            name="Academias"
            href="/superadmin/academies"
            icon={Building2}
            isActive={location.pathname.startsWith('/superadmin/academies')}
          />
          <SidebarItem
            name="Usuarios"
            href="/superadmin/users"
            icon={Users}
            isActive={location.pathname.startsWith('/superadmin/users')}
          />
          <SidebarItem
            name="Planes"
            href="/superadmin/pricing"
            icon={DollarSign}
            isActive={location.pathname.startsWith('/superadmin/pricing')}
          />
          <SidebarItem
            name="Reportes"
            href="/superadmin/reports"
            icon={BarChart}
            isActive={location.pathname.startsWith('/superadmin/reports')}
          />
          <SidebarItem
            name="Configuración"
            href="/superadmin/settings"
            icon={Settings}
            isActive={location.pathname.startsWith('/superadmin/settings')}
          />
        </nav>
      </div>
    </div>
  );
}