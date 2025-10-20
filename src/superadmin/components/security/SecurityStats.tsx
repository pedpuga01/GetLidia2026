import React from 'react';
import { Shield, AlertTriangle, UserX, Lock } from 'lucide-react';
import { useSecurityStore } from '@/superadmin/stores/useSecurityStore';
import { SEVERITY_LEVELS } from '@/lib/validation/securityValidation';

export function SecurityStats() {
  const { events } = useSecurityStore();

  const criticalEvents = events.filter(e => e.severity === SEVERITY_LEVELS.CRITICAL).length;
  const failedLogins = events.filter(e => e.type === 'login_failure').length;
  const suspiciousIPs = new Set(events.filter(e => e.severity === SEVERITY_LEVELS.HIGH).map(e => e.ip)).size;

  return (
    <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
      <div className="bg-white rounded-lg shadow-sm p-6">
        <div className="flex items-center gap-4">
          <div className="rounded-full bg-red-100 p-3">
            <AlertTriangle className="h-6 w-6 text-red-600" />
          </div>
          <div>
            <p className="text-sm font-medium text-gray">Eventos Críticos</p>
            <p className="text-2xl font-semibold text-navy">{criticalEvents}</p>
          </div>
        </div>
      </div>

      <div className="bg-white rounded-lg shadow-sm p-6">
        <div className="flex items-center gap-4">
          <div className="rounded-full bg-yellow-100 p-3">
            <UserX className="h-6 w-6 text-yellow-600" />
          </div>
          <div>
            <p className="text-sm font-medium text-gray">Intentos Fallidos</p>
            <p className="text-2xl font-semibold text-navy">{failedLogins}</p>
          </div>
        </div>
      </div>

      <div className="bg-white rounded-lg shadow-sm p-6">
        <div className="flex items-center gap-4">
          <div className="rounded-full bg-orange-100 p-3">
            <Shield className="h-6 w-6 text-orange-600" />
          </div>
          <div>
            <p className="text-sm font-medium text-gray">IPs Sospechosas</p>
            <p className="text-2xl font-semibold text-navy">{suspiciousIPs}</p>
          </div>
        </div>
      </div>

      <div className="bg-white rounded-lg shadow-sm p-6">
        <div className="flex items-center gap-4">
          <div className="rounded-full bg-green-100 p-3">
            <Lock className="h-6 w-6 text-green-600" />
          </div>
          <div>
            <p className="text-sm font-medium text-gray">2FA Activo</p>
            <p className="text-2xl font-semibold text-navy">87%</p>
          </div>
        </div>
      </div>
    </div>
  );
}