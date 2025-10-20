import React, { useState } from 'react';
import { Download, Filter } from 'lucide-react';
import { useSecurityStore } from '@/superadmin/stores/useSecurityStore';
import { Button } from '@/shared/components/ui/Button';
import { Input } from '@/shared/components/ui/Input';
import { formatDateTime } from '@/shared/utils/date';

type AuditFilters = {
  startDate: string;
  endDate: string;
  eventType: string;
  userId: string;
};

export function SecurityAudit() {
  const { events, fetchEvents } = useSecurityStore();
  const [filters, setFilters] = useState<AuditFilters>({
    startDate: '',
    endDate: '',
    eventType: '',
    userId: '',
  });

  const handleExport = () => {
    const csvContent = [
      ['Fecha', 'Tipo', 'Usuario', 'IP', 'Detalles'].join(','),
      ...events.map(event => [
        formatDateTime(event.timestamp),
        event.type,
        event.userId || 'N/A',
        event.ip,
        JSON.stringify(event.details)
      ].join(','))
    ].join('\n');

    const blob = new Blob([csvContent], { type: 'text/csv' });
    const url = window.URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `audit-log-${new Date().toISOString()}.csv`;
    a.click();
  };

  return (
    <div className="bg-white rounded-lg shadow-sm">
      <div className="p-6">
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-lg font-medium text-navy">Registro de Auditoría</h2>
          <Button
            variant="outline"
            onClick={handleExport}
            icon={Download}
          >
            Exportar CSV
          </Button>
        </div>

        <div className="grid grid-cols-1 gap-4 mb-6 sm:grid-cols-4">
          <Input
            type="date"
            label="Fecha Inicio"
            value={filters.startDate}
            onChange={(e) => setFilters({ ...filters, startDate: e.target.value })}
          />
          <Input
            type="date"
            label="Fecha Fin"
            value={filters.endDate}
            onChange={(e) => setFilters({ ...filters, endDate: e.target.value })}
          />
          <div>
            <label className="block text-sm font-medium text-navy mb-1">
              Tipo de Evento
            </label>
            <select
              value={filters.eventType}
              onChange={(e) => setFilters({ ...filters, eventType: e.target.value })}
              className="block w-full rounded-md border-gray shadow-sm focus:border-primary focus:ring-primary sm:text-sm"
            >
              <option value="">Todos</option>
              <option value="login_success">Login Exitoso</option>
              <option value="login_failure">Login Fallido</option>
              <option value="password_change">Cambio de Contraseña</option>
              <option value="settings_change">Cambio de Configuración</option>
            </select>
          </div>
          <Input
            label="ID de Usuario"
            value={filters.userId}
            onChange={(e) => setFilters({ ...filters, userId: e.target.value })}
          />
        </div>

        <div className="overflow-x-auto">
          <table className="min-w-full divide-y divide-gray">
            <thead className="bg-light">
              <tr>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray uppercase tracking-wider">
                  Fecha
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray uppercase tracking-wider">
                  Tipo
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray uppercase tracking-wider">
                  Usuario
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray uppercase tracking-wider">
                  IP
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray uppercase tracking-wider">
                  Detalles
                </th>
              </tr>
            </thead>
            <tbody className="bg-white divide-y divide-gray">
              {events.map((event) => (
                <tr key={event.id}>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray">
                    {formatDateTime(event.timestamp)}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                      event.type.includes('failure') 
                        ? 'bg-red-100 text-red-800'
                        : 'bg-green-100 text-green-800'
                    }`}>
                      {event.type}
                    </span>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-navy">
                    {event.userId || 'N/A'}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray">
                    {event.ip}
                  </td>
                  <td className="px-6 py-4">
                    <pre className="text-xs text-gray whitespace-pre-wrap">
                      {JSON.stringify(event.details, null, 2)}
                    </pre>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}