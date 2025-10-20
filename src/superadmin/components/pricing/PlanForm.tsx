import React from 'react';
import { LIMIT_TYPES, PREMIUM_FEATURES } from '@/lib/validation/planValidation';
import { Input } from '@/shared/components/ui/Input';
import { Button } from '@/shared/components/ui/Button';
import { formatCurrency } from '@/shared/utils/currency';

type PlanFormProps = {
  onSubmit: (data: any) => void;
  onCancel: () => void;
  initialData?: any;
};

export function PlanForm({ onSubmit, onCancel, initialData }: PlanFormProps) {
  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const formData = new FormData(e.currentTarget);
    
    const planData = {
      name: formData.get('name'),
      description: formData.get('description'),
      basePrice: Number(formData.get('basePrice')),
      billingCycle: formData.get('billingCycle'),
      trialDays: Number(formData.get('trialDays')),
      limits: {
        [LIMIT_TYPES.STUDENTS]: Number(formData.get('limitStudents')),
        [LIMIT_TYPES.TEACHERS]: Number(formData.get('limitTeachers')),
        [LIMIT_TYPES.STORAGE_GB]: Number(formData.get('limitStorage')),
        [LIMIT_TYPES.COURSES]: Number(formData.get('limitCourses')),
        [LIMIT_TYPES.ROOMS]: Number(formData.get('limitRooms')),
      },
      features: {
        [PREMIUM_FEATURES.STYLE_PROGRAM]: formData.get('featureStyleProgram') === 'on',
        [PREMIUM_FEATURES.ADVANCED_REPORTS]: formData.get('featureAdvancedReports') === 'on',
        [PREMIUM_FEATURES.API_ACCESS]: formData.get('featureApiAccess') === 'on',
        [PREMIUM_FEATURES.CUSTOM_DOMAIN]: formData.get('featureCustomDomain') === 'on',
        [PREMIUM_FEATURES.WHITE_LABEL]: formData.get('featureWhiteLabel') === 'on',
        [PREMIUM_FEATURES.PRIORITY_SUPPORT]: formData.get('featurePrioritySupport') === 'on',
      },
      additionalPricing: {
        extraStudentPrice: Number(formData.get('extraStudentPrice')),
        extraStoragePrice: Number(formData.get('extraStoragePrice')),
        extraTeacherPrice: Number(formData.get('extraTeacherPrice')),
      },
      isActive: true,
      order: initialData?.order ?? 0,
    };

    onSubmit(planData);
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-8">
      <div className="space-y-6">
        <h3 className="text-lg font-medium text-navy">Información Básica</h3>
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
          <div className="sm:col-span-2">
            <Input
              label="Nombre del Plan"
              name="name"
              required
              defaultValue={initialData?.name}
            />
          </div>

          <div className="sm:col-span-2">
            <Input
              label="Descripción"
              name="description"
              as="textarea"
              rows={3}
              defaultValue={initialData?.description}
            />
          </div>

          <div>
            <Input
              label="Precio Base"
              name="basePrice"
              type="number"
              min="0"
              required
              defaultValue={initialData?.basePrice}
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-navy">
              Ciclo de Facturación
            </label>
            <select
              name="billingCycle"
              className="mt-1 block w-full rounded-md border-gray shadow-sm focus:border-primary focus:ring-primary sm:text-sm"
              defaultValue={initialData?.billingCycle ?? 'monthly'}
            >
              <option value="monthly">Mensual</option>
              <option value="yearly">Anual</option>
            </select>
          </div>

          <div>
            <Input
              label="Días de Prueba"
              name="trialDays"
              type="number"
              min="0"
              max="30"
              defaultValue={initialData?.trialDays ?? 14}
            />
          </div>
        </div>
      </div>

      <div className="space-y-6">
        <h3 className="text-lg font-medium text-navy">Límites del Plan</h3>
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-3">
          <div>
            <Input
              label="Estudiantes"
              name="limitStudents"
              type="number"
              min="10"
              max="1000"
              required
              defaultValue={initialData?.limits?.students ?? 50}
            />
          </div>
          <div>
            <Input
              label="Profesores"
              name="limitTeachers"
              type="number"
              min="1"
              max="100"
              required
              defaultValue={initialData?.limits?.teachers ?? 5}
            />
          </div>
          <div>
            <Input
              label="Almacenamiento (GB)"
              name="limitStorage"
              type="number"
              min="1"
              max="1000"
              required
              defaultValue={initialData?.limits?.storage_gb ?? 10}
            />
          </div>
          <div>
            <Input
              label="Cursos"
              name="limitCourses"
              type="number"
              min="1"
              max="500"
              required
              defaultValue={initialData?.limits?.courses ?? 20}
            />
          </div>
          <div>
            <Input
              label="Salas"
              name="limitRooms"
              type="number"
              min="1"
              max="50"
              required
              defaultValue={initialData?.limits?.rooms ?? 5}
            />
          </div>
        </div>
      </div>

      <div className="space-y-6">
        <h3 className="text-lg font-medium text-navy">Características Premium</h3>
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <label className="flex items-center space-x-3">
            <input
              type="checkbox"
              name="featureStyleProgram"
              className="h-4 w-4 rounded border-gray text-primary focus:ring-primary"
              defaultChecked={initialData?.features?.style_program}
            />
            <span className="text-sm text-navy">Programa de Estilos</span>
          </label>
          <label className="flex items-center space-x-3">
            <input
              type="checkbox"
              name="featureAdvancedReports"
              className="h-4 w-4 rounded border-gray text-primary focus:ring-primary"
              defaultChecked={initialData?.features?.advanced_reports}
            />
            <span className="text-sm text-navy">Reportes Avanzados</span>
          </label>
          <label className="flex items-center space-x-3">
            <input
              type="checkbox"
              name="featureApiAccess"
              className="h-4 w-4 rounded border-gray text-primary focus:ring-primary"
              defaultChecked={initialData?.features?.api_access}
            />
            <span className="text-sm text-navy">Acceso API</span>
          </label>
          <label className="flex items-center space-x-3">
            <input
              type="checkbox"
              name="featureCustomDomain"
              className="h-4 w-4 rounded border-gray text-primary focus:ring-primary"
              defaultChecked={initialData?.features?.custom_domain}
            />
            <span className="text-sm text-navy">Dominio Personalizado</span>
          </label>
          <label className="flex items-center space-x-3">
            <input
              type="checkbox"
              name="featureWhiteLabel"
              className="h-4 w-4 rounded border-gray text-primary focus:ring-primary"
              defaultChecked={initialData?.features?.white_label}
            />
            <span className="text-sm text-navy">White Label</span>
          </label>
          <label className="flex items-center space-x-3">
            <input
              type="checkbox"
              name="featurePrioritySupport"
              className="h-4 w-4 rounded border-gray text-primary focus:ring-primary"
              defaultChecked={initialData?.features?.priority_support}
            />
            <span className="text-sm text-navy">Soporte Prioritario</span>
          </label>
        </div>
      </div>

      <div className="space-y-6">
        <h3 className="text-lg font-medium text-navy">Precios Adicionales</h3>
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-3">
          <div>
            <Input
              label="Precio por Estudiante Extra"
              name="extraStudentPrice"
              type="number"
              min="0"
              required
              defaultValue={initialData?.additionalPricing?.extraStudentPrice ?? 5000}
            />
          </div>
          <div>
            <Input
              label="Precio por GB Extra"
              name="extraStoragePrice"
              type="number"
              min="0"
              required
              defaultValue={initialData?.additionalPricing?.extraStoragePrice ?? 1000}
            />
          </div>
          <div>
            <Input
              label="Precio por Profesor Extra"
              name="extraTeacherPrice"
              type="number"
              min="0"
              required
              defaultValue={initialData?.additionalPricing?.extraTeacherPrice ?? 10000}
            />
          </div>
        </div>
      </div>

      <div className="flex justify-end gap-4">
        <Button
          type="button"
          variant="outline"
          onClick={onCancel}
        >
          Cancelar
        </Button>
        <Button type="submit">
          {initialData ? 'Actualizar Plan' : 'Crear Plan'}
        </Button>
      </div>
    </form>
  );
}