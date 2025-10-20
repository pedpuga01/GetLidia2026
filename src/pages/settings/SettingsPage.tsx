import React from 'react';
import { Cog, Palette, Bell, Building2, Globe2, Database, Shield } from 'lucide-react';
import { GeneralSettings } from '@/components/settings/GeneralSettings';
import { VisualSettings } from '@/components/settings/VisualSettings';
import { NotificationSettings } from '@/components/settings/NotificationSettings';
import { IntegrationSettings } from '@/components/settings/IntegrationSettings';
import { AcademyDataForm } from '@/components/settings/business/AcademyDataForm';
import { ApiKeyManager } from '@/components/settings/integrations/ApiKeyManager';

const tabs = [
  { id: 'general', name: 'General', icon: Cog },
  { id: 'visual', name: 'Personalización Visual', icon: Palette },
  { id: 'notifications', name: 'Notificaciones', icon: Bell },
  { id: 'business', name: 'Datos de la Academia', icon: Building2 },
  { id: 'integrations', name: 'Integraciones', icon: Globe2 },
  { id: 'api', name: 'API Keys', icon: Database },
  { id: 'roles', name: 'Roles y Permisos', icon: Shield },
];

export function SettingsPage() {
  const [currentTab, setCurrentTab] = React.useState('general');

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold text-gray-900">Configuración</h1>
        <p className="mt-2 text-sm text-gray-500">
          Administra la configuración general de la plataforma
        </p>
      </div>

      <div className="flex gap-6">
        <div className="w-64 shrink-0">
          <nav className="flex flex-col space-y-1">
            {tabs.map((tab) => {
              const Icon = tab.icon;
              return (
                <button
                  key={tab.id}
                  onClick={() => setCurrentTab(tab.id)}
                  className={`flex items-center gap-2 rounded-lg px-3 py-2 text-sm font-medium ${
                    currentTab === tab.id
                      ? 'bg-gray-100 text-gray-900'
                      : 'text-gray-600 hover:bg-gray-50 hover:text-gray-900'
                  }`}
                >
                  <Icon className="h-5 w-5" />
                  {tab.name}
                </button>
              );
            })}
          </nav>
        </div>

        <div className="flex-1">
          <div className="rounded-lg bg-white shadow">
            <div className="p-6">
              {currentTab === 'general' && <GeneralSettings />}
              {currentTab === 'visual' && <VisualSettings />}
              {currentTab === 'notifications' && <NotificationSettings />}
              {currentTab === 'business' && <AcademyDataForm />}
              {currentTab === 'integrations' && <IntegrationSettings />}
              {currentTab === 'api' && <ApiKeyManager />}
              {currentTab === 'roles' && <div>Roles y Permisos</div>}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}