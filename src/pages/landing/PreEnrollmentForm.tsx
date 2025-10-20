import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { supabase } from '@/lib/supabase/client';
import { useToast } from '@/shared/hooks/useToast';
import { Input } from '@/shared/components/ui/Input';
import { Button } from '@/shared/components/ui/Button';
import { useRutInput } from '@/lib/hooks/useRutInput';
import { PreEnrollment } from '@/types/enrollment';

export function PreEnrollmentForm() {
  const [hasGuardian, setHasGuardian] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const navigate = useNavigate();
  const toast = useToast();
  const studentRut = useRutInput();
  const guardianRut = useRutInput();

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setIsSubmitting(true);

    try {
      const formData = new FormData(e.currentTarget);
      
      const preEnrollment: Omit<PreEnrollment, 'id' | 'status' | 'createdAt' | 'updatedAt'> = {
        academyId: import.meta.env.VITE_ACADEMY_ID,
        studentInfo: {
          firstName: formData.get('firstName') as string,
          lastName: formData.get('lastName') as string,
          secondLastName: formData.get('secondLastName') as string,
          documentId: studentRut.value,
          email: formData.get('email') as string,
          phone: formData.get('phone') as string,
          birthDate: formData.get('birthDate') as string,
        },
        coursePreference: {
          courseType: formData.get('courseType') as string,
          schedule: {
            preferredDays: formData.getAll('preferredDays') as string[],
            preferredTimeSlot: formData.get('preferredTimeSlot') as 'morning' | 'afternoon' | 'evening',
          },
          comments: formData.get('comments') as string,
        },
      };

      if (hasGuardian) {
        preEnrollment.guardianInfo = {
          firstName: formData.get('guardianFirstName') as string,
          lastName: formData.get('guardianLastName') as string,
          secondLastName: formData.get('guardianSecondLastName') as string,
          documentId: guardianRut.value,
          email: formData.get('guardianEmail') as string,
          phone: formData.get('guardianPhone') as string,
          relationship: formData.get('guardianRelationship') as string,
        };
      }

      const { error } = await supabase
        .from('pre_enrollments')
        .insert(preEnrollment);

      if (error) throw error;

      toast.success({
        title: '¡Registro exitoso!',
        message: 'Nos contactaremos contigo pronto'
      });

      navigate('/pre-enrollment/success');
    } catch (error) {
      toast.error({
        title: 'Error en el registro',
        message: 'Por favor intenta nuevamente'
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-8">
      <div className="space-y-6">
        <h2 className="text-2xl font-bold text-navy">Información del Estudiante</h2>
        
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
          <Input
            label="Nombres"
            name="firstName"
            required
          />
          <Input
            label="Apellido Paterno"
            name="lastName"
            required
          />
          <Input
            label="Apellido Materno"
            name="secondLastName"
            required
          />
          <Input
            label="RUT"
            value={studentRut.value}
            onChange={studentRut.onChange}
            error={studentRut.error}
            required
          />
          <Input
            label="Email"
            name="email"
            type="email"
            required
          />
          <Input
            label="Teléfono"
            name="phone"
            type="tel"
            placeholder="+56 9 1234 5678"
          />
          <Input
            label="Fecha de Nacimiento"
            name="birthDate"
            type="date"
            required
          />
        </div>
      </div>

      <div className="space-y-6">
        <div className="flex items-center justify-between">
          <h2 className="text-2xl font-bold text-navy">Apoderado</h2>
          <label className="flex items-center">
            <input
              type="checkbox"
              checked={hasGuardian}
              onChange={(e) => setHasGuardian(e.target.checked)}
              className="h-4 w-4 text-primary rounded border-gray focus:ring-primary"
            />
            <span className="ml-2 text-sm text-gray">¿Es menor de edad?</span>
          </label>
        </div>

        {hasGuardian && (
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
            <Input
              label="Nombres"
              name="guardianFirstName"
              required={hasGuardian}
            />
            <Input
              label="Apellido Paterno"
              name="guardianLastName"
              required={hasGuardian}
            />
            <Input
              label="Apellido Materno"
              name="guardianSecondLastName"
              required={hasGuardian}
            />
            <Input
              label="RUT"
              value={guardianRut.value}
              onChange={guardianRut.onChange}
              error={guardianRut.error}
              required={hasGuardian}
            />
            <Input
              label="Email"
              name="guardianEmail"
              type="email"
              required={hasGuardian}
            />
            <Input
              label="Teléfono"
              name="guardianPhone"
              type="tel"
              required={hasGuardian}
              placeholder="+56 9 1234 5678"
            />
            <div className="sm:col-span-2">
              <label className="block text-sm font-medium text-navy">
                Relación con el Estudiante
              </label>
              <select
                name="guardianRelationship"
                required={hasGuardian}
                className="mt-1 block w-full rounded-md border-gray shadow-sm focus:border-primary focus:ring-primary sm:text-sm"
              >
                <option value="">Seleccione una relación</option>
                <option value="mother">Madre</option>
                <option value="father">Padre</option>
                <option value="grandparent">Abuelo/a</option>
                <option value="sibling">Hermano/a</option>
                <option value="other">Otro</option>
              </select>
            </div>
          </div>
        )}
      </div>

      <div className="space-y-6">
        <h2 className="text-2xl font-bold text-navy">Preferencias de Curso</h2>
        
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
          <div className="sm:col-span-2">
            <label className="block text-sm font-medium text-navy">
              Tipo de Curso
            </label>
            <select
              name="courseType"
              required
              className="mt-1 block w-full rounded-md border-gray shadow-sm focus:border-primary focus:ring-primary sm:text-sm"
            >
              <option value="">Seleccione un tipo</option>
              <option value="basic">Inglés Básico</option>
              <option value="intermediate">Inglés Intermedio</option>
              <option value="advanced">Inglés Avanzado</option>
              <option value="toefl">Preparación TOEFL</option>
            </select>
          </div>

          <div className="sm:col-span-2">
            <label className="block text-sm font-medium text-navy mb-2">
              Días Preferidos
            </label>
            <div className="grid grid-cols-2 gap-4 sm:grid-cols-3">
              {['Lunes', 'Martes', 'Miércoles', 'Jueves', 'Viernes', 'Sábado'].map(day => (
                <label key={day} className="flex items-center">
                  <input
                    type="checkbox"
                    name="preferredDays"
                    value={day}
                    className="h-4 w-4 text-primary rounded border-gray focus:ring-primary"
                  />
                  <span className="ml-2 text-sm text-gray">{day}</span>
                </label>
              ))}
            </div>
          </div>

          <div className="sm:col-span-2">
            <label className="block text-sm font-medium text-navy">
              Horario Preferido
            </label>
            <select
              name="preferredTimeSlot"
              required
              className="mt-1 block w-full rounded-md border-gray shadow-sm focus:border-primary focus:ring-primary sm:text-sm"
            >
              <option value="">Seleccione un horario</option>
              <option value="morning">Mañana (09:00 - 13:00)</option>
              <option value="afternoon">Tarde (14:00 - 18:00)</option>
              <option value="evening">Vespertino (18:00 - 21:00)</option>
            </select>
          </div>

          <div className="sm:col-span-2">
            <Input
              label="Comentarios Adicionales"
              name="comments"
              as="textarea"
              rows={3}
              placeholder="Información adicional relevante..."
            />
          </div>
        </div>
      </div>

      <div className="flex justify-end">
        <Button
          type="submit"
          isLoading={isSubmitting}
          disabled={isSubmitting}
        >
          Enviar Prematrícula
        </Button>
      </div>
    </form>
  );
}