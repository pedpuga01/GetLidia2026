import React, { useState } from 'react';
import { useSecurityStore } from '@/superadmin/stores/useSecurityStore';
import { formatDateTime } from '@/shared/utils/date';
import { SEVERITY_LEVELS } from '@/lib/validation/securityValidation';

export function SecurityEvents() {
  const { events } = useSecurityStore();
  const [selectedSeverity, setSelectedSeverity] = useState<string>('all');

  const filteredEvents = selectedSeverity === 'all'
    ? events
    : events.filter(event => event.severity === selectedSeverity);

  const getSeverityColor = (severity: string) => {
    switch (severity) {
      case SEVERITY_LEVELS.CRITICAL:
        return 'bg-red-100 text-red-800';
      case SEVERITY_LEVELS.HIGH:
        return 'bg-orange-100 text-orange-800';
      case SEVERITY_LEVELS.MEDIUM:
        return 'bg-yellow-100 text-yellow-800';
      default:
        return 'bg-green-100 text-green-800';
    }
  };

  return (
    <div className="bg-white rounded-lg shadow-sm">
      <div className="p-6">
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-lg font-medium text-navy">Eventos de Seguridad</h2>
          <select
            value={selectedSeverity}
            onChange={(e) => setSelectedSeverity(e.target.value)}
            className="rounded-md border-gray shadow-sm focus:border-primary focus:ring-primary sm:text-sm"
          >
            <option value="all">Todos los niveles</option>
            <option value={SEVERITY_LEVELS.CRITICAL}>Crítico</option>
            <option value={SEVERITY_LEVELS.HIGH}>Alto</option>
            <option value={SEVERITY_LEVELS.MEDIUM}>Medio</option>
            <option value={SEVERITY_LEVELS.LOW}>Bajo</option>
          </select>
        </div>

        <div className="overflow-x-auto">
          <table className="min-w-full divide-y divide-gray">
            <thead className="bg-light">
              <tr>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray uppercase tracking-wider">
                  Timestamp
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray uppercase tracking-wider">
                  Tipo
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray uppercase tracking-wider">
                  Severidad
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
              {filteredEvents.map((event) => (
                <tr key={event.id}>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray">
                    {formatDateTime(event.timestamp)}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-navy">
                    {event.type}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                      getSeverityColor(event.severity)
                    }`}>
                      {event.severity}
                    </span>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray">
                    {event.ip}
                  </td>
                  <td className="px-6 py-4 text-sm text-gray">
                    <pre className="whitespace-pre-wrap font-mono text-xs">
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