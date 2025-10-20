import React from 'react';
import { Check, X, Pencil } from 'lucide-react';
import { formatCurrency } from '@/shared/utils/currency';
import { Button } from '@/shared/components/ui/Button';
import { PREMIUM_FEATURES } from '@/lib/validation/planValidation';

type PlanCardProps = {
  plan: any;
  onEdit: () => void;
  onToggleStatus: () => void;
};

export function PlanCard({ plan, onEdit, onToggleStatus }: PlanCardProps) {
  const featureLabels = {
    [PREMIUM_FEATURES.STYLE_PROGRAM]: 'Programa de Estilos',
    [PREMIUM_FEATURES.ADVANCED_REPORTS]: 'Reportes Avanzados',
    [PREMIUM_FEATURES.API_ACCESS]: 'Acceso API',
    [PREMIUM_FEATURES.CUSTOM_DOMAIN]: 'Dominio Personalizado',
    [PREMIUM_FEATURES.WHITE_LABEL]: 'White Label',
    [PREMIUM_FEATURES.PRIORITY_SUPPORT]: 'Soporte Prioritario',
  };

  return (
    <div className={`bg-white rounded-lg shadow-sm p-6 ${!plan.isActive && 'opacity-75'}`}>
      <div className="flex justify-between items-start">
        <div>
          <h3 className="text-lg font-semibold text-navy">{plan.name}</h3>
          <p className="text-gray mt-1">{plan.description}</p>
        </div>
        <span className={`px-3 py-1 rounded-full text-sm font-medium ${
          plan.isActive 
            ? 'bg-green-100 text-green-800' 
            : 'bg-red-100 text-red-800'
        }`}>
          {plan.isActive ? 'Activo' : 'Inactivo'}
        </span>
      </div>

      <div className="mt-4">
        <div className="text-2xl font-bold text-navy">
          {formatCurrency(plan.basePrice)}
          <span className="text-sm font-normal text-gray">
            /{plan.billingCycle === 'monthly' ? 'mes' : 'año'}
          </span>
        </div>
        {plan.trialDays > 0 && (
          <p className="text-sm text-gray mt-1">
            {plan.trialDays} días de prueba gratis
          </p>
        )}
      </div>

      <div className="mt-6 space-y-4">
        <div className="space-y-2">
          <h4 className="text-sm font-medium text-navy">Límites</h4>
          <ul className="space-y-2 text-sm">
            <li className="flex justify-between">
              <span className="text-gray">Estudiantes</span>
              <span className="font-medium text-navy">{plan.limits.students}</span>
            </li>
            <li className="flex justify-between">
              <span className="text-gray">Profesores</span>
              <span className="font-medium text-navy">{plan.limits.teachers}</span>
            </li>
            <li className="flex justify-between">
              <span className="text-gray">Almacenamiento</span>
              <span className="font-medium text-navy">{plan.limits.storage_gb} GB</span>
            </li>
            <li className="flex justify-between">
              <span className="text-gray">Cursos</span>
              <span className="font-medium text-navy">{plan.limits.courses}</span>
            </li>
            <li className="flex justify-between">
              <span className="text-gray">Salas</span>
              <span className="font-medium text-navy">{plan.limits.rooms}</span>
            </li>
          </ul>
        </div>

        <div className="space-y-2">
          <h4 className="text-sm font-medium text-navy">Características</h4>
          <ul className="space-y-2 text-sm">
            {Object.entries(plan.features).map(([key, enabled]) => (
              <li key={key} className="flex items-center gap-2">
                {enabled ? (
                  <Check className="h-4 w-4 text-green-500" />
                ) : (
                  <X className="h-4 w-4 text-red-500" />
                )}
                <span className="text-gray">
                  {featureLabels[key as keyof typeof PREMIUM_FEATURES]}
                </span>
              </li>
            ))}
          </ul>
        </div>

        <div className="space-y-2">
          <h4 className="text-sm font-medium text-navy">Precios Adicionales</h4>
          <ul className="space-y-2 text-sm">
            <li className="flex justify-between">
              <span className="text-gray">Estudiante extra</span>
              <span className="font-medium text-navy">
                {formatCurrency(plan.additionalPricing.extraStudentPrice)}
              </span>
            </li>
            <li className="flex justify-between">
              <span className="text-gray">GB extra</span>
              <span className="font-medium text-navy">
                {formatCurrency(plan.additionalPricing.extraStoragePrice)}
              </span>
            </li>
            <li className="flex justify-between">
              <span className="text-gray">Profesor extra</span>
              <span className="font-medium text-navy">
                {formatCurrency(plan.additionalPricing.extraTeacherPrice)}
              </span>
            </li>
          </ul>
        </div>
      </div>

      <div className="mt-6 flex justify-end gap-2">
        <Button
          variant="ghost"
          onClick={onEdit}
          icon={Pencil}
        >
          Editar
        </Button>
        <Button
          variant={plan.isActive ? 'danger' : 'primary'}
          onClick={onToggleStatus}
        >
          {plan.isActive ? 'Desactivar' : 'Activar'}
        </Button>
      </div>
    </div>
  );
}