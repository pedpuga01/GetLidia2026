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
import { SidebarItem } from '@/shared/components/layout/navigation/SidebarItem';

export function SuperAdminSidebar() {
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