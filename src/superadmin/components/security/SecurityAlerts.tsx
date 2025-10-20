import React from 'react';
import { AlertTriangle, Shield, Bell } from 'lucide-react';
import { useSecurityStore } from '@/superadmin/stores/useSecurityStore';
import { formatDateTime } from '@/shared/utils/date';

export function SecurityAlerts() {
  const { events } = useSecurityStore();
  
  // Filtrar eventos críticos y de alta severidad
  const criticalEvents = events.filter(e => 
    e.severity === 'critical' || e.severity === 'high'
  ).slice(0, 5);

  return (
    <div className="bg-white rounded-lg shadow-sm">
      <div className="p-6">
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-lg font-medium text-navy">Alertas de Seguridad</h2>
          <Bell className="h-5 w-5 text-gray" />
        </div>

        {criticalEvents.length > 0 ? (
          <div className="space-y-4">
            {criticalEvents.map((event) => (
              <div 
                key={event.id}
                className={`p-4 rounded-lg ${
                  event.severity === 'critical' 
                    ? 'bg-red-50 border-l-4 border-red-500'
                    : 'bg-orange-50 border-l-4 border-orange-500'
                }`}
              >
                <div className="flex items-start">
                  <div className="flex-shrink-0">
                    {event.severity === 'critical' ? (
                      <AlertTriangle className="h-5 w-5 text-red-500" />
                    ) : (
                      <Shield className="h-5 w-5 text-orange-500" />
                    )}
                  </div>
                  <div className="ml-3 flex-1">
                    <h3 className={`text-sm font-medium ${
                      event.severity === 'critical' ? 'text-red-800' : 'text-orange-800'
                    }`}>
                      {event.type}
                    </h3>
                    <div className="mt-1 text-sm text-gray">
                      <p>IP: {event.ip}</p>
                      {event.userId && <p>Usuario: {event.userId}</p>}
                      <p className="text-xs mt-1">
                        {formatDateTime(event.timestamp)}
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="text-center py-6">
            <Shield className="mx-auto h-12 w-12 text-gray" />
            <h3 className="mt-2 text-sm font-medium text-navy">Sin alertas</h3>
            <p className="mt-1 text-sm text-gray">
              No hay alertas críticas en este momento
            </p>
          </div>
        )}
      </div>
    </div>
  );
}