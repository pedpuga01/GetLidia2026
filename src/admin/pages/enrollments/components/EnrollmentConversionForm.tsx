import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { PreEnrollment } from '@/types/enrollment';
import { useCourseStore } from '@/stores/useCourseStore';
import { useStudentStore } from '@/stores/useStudentStore';
import { useToast } from '@/shared/hooks/useToast';
import { Input } from '@/shared/components/ui/Input';
import { Button } from '@/shared/components/ui/Button';
import { formatCurrency } from '@/shared/utils/currency';

type EnrollmentConversionFormProps = {
  preEnrollment: PreEnrollment;
  onSuccess: () => void;
  onCancel: () => void;
};

export function EnrollmentConversionForm({
  preEnrollment,
  onSuccess,
  onCancel
}: EnrollmentConversionFormProps) {
  const { courses } = useCourseStore();
  const { addStudent } = useStudentStore();
  const [isSubmitting, setIsSubmitting] = useState(false);
  const navigate = useNavigate();
  const toast = useToast();

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setIsSubmitting(true);

    try {
      const formData = new FormData(e.currentTarget);
      
      // Crear el estudiante
      const studentData = {
        ...preEnrollment.studentInfo,
        status: 'active',
        hasGuardian: !!preEnrollment.guardianInfo,
        enrollmentDate: new Date().toISOString(),
        courses: [{
          id: formData.get('courseId') as string,
          discount: Number(formData.get('discount')) || 0
        }],
        address: {
          street: formData.get('street') as string,
          number: formData.get('number') as string,
          unit: formData.get('unit') as string,
          commune: formData.get('commune') as string,
          region: Number(formData.get('region')),
        }
      };

      await addStudent(studentData);

      toast.success({
        title: 'Matrícula completada',
        message: 'El estudiante ha sido registrado exitosamente'
      });

      onSuccess();
      navigate('/admin/students');
    } catch (error) {
      toast.error({
        title: 'Error',
        message: 'No se pudo completar la matrícula'
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  const availableCourses = courses.filter(course => 
    course.type === preEnrollment.coursePreference.courseType &&
    course.status === 'active'
  );

  return (
    <form onSubmit={handleSubmit} className="space-y-8">
      <div>
        <h3 className="text-lg font-medium text-navy">Asignación de Curso</h3>
        <div className="mt-4 space-y-4">
          <div>
            <label className="block text-sm font-medium text-navy">
              Curso
            </label>
            <select
              name="courseId"
              required
              className="mt-1 block w-full rounded-md border-gray shadow-sm focus:border-primary focus:ring-primary sm:text-sm"
            >
              <option value="">Seleccione un curso</option>
              {availableCourses.map(course => (
                <option key={course.id} value={course.id}>
                  {course.name} - {course.schedule.days.join(', ')} {course.schedule.startTime}-{course.schedule.endTime} - {formatCurrency(course.price)}
                </option>
              ))}
            </select>
          </div>

          <div>
            <Input
              label="Descuento (%)"
              name="discount"
              type="number"
              min="0"
              max="100"
              defaultValue="0"
            />
          </div>
        </div>
      </div>

      <div>
        <h3 className="text-lg font-medium text-navy">Dirección</h3>
        <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2">
          <div className="sm:col-span-2">
            <Input
              label="Calle"
              name="street"
              required
            />
          </div>

          <div>
            <Input
              label="Número"
              name="number"
              required
            />
          </div>

          <div>
            <Input
              label="Depto/Casa"
              name="unit"
            />
          </div>

          <div>
            <Input
              label="Comuna"
              name="commune"
              required
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-navy">
              Región
            </label>
            <select
              name="region"
              required
              className="mt-1 block w-full rounded-md border-gray shadow-sm focus:border-primary focus:ring-primary sm:text-sm"
            >
              <option value="">Seleccione una región</option>
              <option value="13">Metropolitana</option>
              {/* Agregar más regiones según necesidad */}
            </select>
          </div>
        </div>
      </div>

      <div className="flex justify-end gap-4">
        <Button
          type="button"
          variant="outline"
          onClick={onCancel}
          disabled={isSubmitting}
        >
          Cancelar
        </Button>
        <Button
          type="submit"
          isLoading={isSubmitting}
          disabled={isSubmitting}
        >
          Completar Matrícula
        </Button>
      </div>
    </form>
  );
}