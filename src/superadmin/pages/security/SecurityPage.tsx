import React, { useEffect } from 'react';
import { Shield } from 'lucide-react';
import { useSecurityStore } from '@/superadmin/stores/useSecurityStore';
import { SecurityStats } from '@/superadmin/components/security/SecurityStats';
import { SecurityEvents } from '@/superadmin/components/security/SecurityEvents';
import { SecurityPolicies } from '@/superadmin/components/security/SecurityPolicies';

export function SecurityPage() {
  const { fetchEvents, fetchPolicies } = useSecurityStore();

  useEffect(() => {
    fetchEvents();
    fetchPolicies();
  }, [fetchEvents, fetchPolicies]);

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          <Shield className="h-8 w-8 text-primary" />
          <h1 className="text-3xl font-bold text-navy">Seguridad</h1>
        </div>
      </div>

      <SecurityStats />
      <SecurityEvents />
      <SecurityPolicies />
    </div>
  );
}