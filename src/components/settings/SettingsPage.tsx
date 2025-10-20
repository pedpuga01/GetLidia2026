import React from 'react';
import { Cog, Palette, Bell, Building2, Globe2, Database, Shield, Code } from 'lucide-react';
import { GeneralSettings } from './GeneralSettings';
import { VisualSettings } from './VisualSettings';
import { NotificationSettings } from './NotificationSettings';
import { IntegrationSettings } from './IntegrationSettings';
import { AcademyDataForm } from './business/AcademyDataForm';
import { ApiKeyManager } from './integrations/ApiKeyManager';
import { WidgetConfig } from './integrations/WidgetConfig';
import { PaymentGateways } from './integrations/PaymentGateways';
import { RolesManager } from './roles/RolesManager';

const tabs = [
  { id: 'general', name: 'General', icon: Cog },
  { id: 'visual', name: 'Personalización Visual', icon: Palette },
  { id: 'notifications', name: 'Notificaciones', icon: Bell },
  { id: 'business', name: 'Datos de la Academia', icon: Building2 },
  { id: 'integrations', name: 'Integraciones', icon: Globe2 },
  { id: 'widget', name: 'Widget', icon: Code },
  { id: 'api', name: 'API Keys', icon: Database },
  { id: 'roles', name: 'Roles y Permisos', icon: Shield },
];

export function SettingsPage() {
  const [currentTab, setCurrentTab] = React.useState('general');

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold text-navy">Configuración</h1>
        <p className="mt-2 text-sm text-gray">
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
                      ? 'bg-light text-navy'
                      : 'text-gray hover:bg-light hover:text-navy'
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
          <div className="rounded-lg bg-white shadow-sm">
            <div className="p-6">
              {currentTab === 'general' && <GeneralSettings />}
              {currentTab === 'visual' && <VisualSettings />}
              {currentTab === 'notifications' && <NotificationSettings />}
              {currentTab === 'business' && <AcademyDataForm />}
              {currentTab === 'integrations' && (
                <div className="space-y-8">
                  <IntegrationSettings />
                  <PaymentGateways />
                </div>
              )}
              {currentTab === 'widget' && <WidgetConfig />}
              {currentTab === 'api' && <ApiKeyManager />}
              {currentTab === 'roles' && <RolesManager />}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}