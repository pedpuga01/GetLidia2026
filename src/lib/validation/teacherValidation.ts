import { z } from 'zod';
import { rutSchema } from './studentValidation';

// Validación de especialidades permitidas
const VALID_SPECIALTIES = [
  'Inglés Básico',
  'Inglés Intermedio', 
  'Inglés Avanzado',
  'Preparación TOEFL',
  'Preparación IELTS',
  'Conversación'
] as const;

// Schema para información bancaria
const bankInfoSchema = z.object({
  bank: z.string().min(1, 'El banco es requerido'),
  accountType: z.enum(['corriente', 'vista', 'ahorro'], {
    errorMap: () => ({ message: 'Tipo de cuenta inválido' })
  }),
  accountNumber: z.string().min(5, 'Número de cuenta inválido')
});

// Schema para disponibilidad
const availabilitySchema = z.array(z.object({
  dayOfWeek: z.enum(['Lunes', 'Martes', 'Miércoles', 'Jueves', 'Viernes', 'Sábado']),
  startTime: z.string().regex(/^([0-1]?[0-9]|2[0-3]):[0-5][0-9]$/, 'Formato de hora inválido'),
  endTime: z.string().regex(/^([0-1]?[0-9]|2[0-3]):[0-5][0-9]$/, 'Formato de hora inválido')
})).refine(slots => {
  // Validar que no haya superposición de horarios
  for (let i = 0; i < slots.length; i++) {
    for (let j = i + 1; j < slots.length; j++) {
      if (slots[i].dayOfWeek === slots[j].dayOfWeek) {
        const start1 = new Date(`1970-01-01T${slots[i].startTime}`);
        const end1 = new Date(`1970-01-01T${slots[i].endTime}`);
        const start2 = new Date(`1970-01-01T${slots[j].startTime}`);
        const end2 = new Date(`1970-01-01T${slots[j].endTime}`);

        if (start1 < end2 && start2 < end1) {
          return false;
        }
      }
    }
  }
  return true;
}, 'Hay horarios superpuestos');

// Schema principal para profesor
export const teacherSchema = z.object({
  firstName: z.string().min(2, 'El nombre debe tener al menos 2 caracteres'),
  lastName: z.string().min(2, 'El apellido debe tener al menos 2 caracteres'),
  documentId: rutSchema,
  email: z.string().email('Email inválido'),
  phone: z.string().min(9, 'Teléfono inválido'),
  specialties: z.array(z.enum(VALID_SPECIALTIES))
    .min(1, 'Debe tener al menos una especialidad')
    .max(4, 'No puede tener más de 4 especialidades'),
  hourlyRate: z.number()
    .min(15000, 'La tarifa por hora no puede ser menor a $15.000')
    .max(100000, 'La tarifa por hora no puede exceder $100.000'),
  status: z.enum(['active', 'inactive']),
  bankInfo: bankInfoSchema,
  address: z.object({
    street: z.string().min(1, 'La calle es requerida'),
    number: z.string().min(1, 'El número es requerido'),
    unit: z.string().optional(),
    commune: z.string().min(1, 'La comuna es requerida'),
    region: z.number().min(1, 'La región es requerida')
  }),
  availability: availabilitySchema
});

// Función para validar profesor
export function validateTeacher(data: unknown) {
  try {
    teacherSchema.parse(data);
    return { isValid: true, errors: [] };
  } catch (error) {
    if (error instanceof z.ZodError) {
      return {
        isValid: false,
        errors: error.errors.map(err => err.message)
      };
    }
    return {
      isValid: false,
      errors: ['Error de validación desconocido']
    };
  }
}

// Validar cambio de tarifa
export function validateRateChange(
  currentRate: number,
  newRate: number
): { isValid: boolean; message?: string } {
  const maxIncrease = currentRate * 1.3; // Máximo 30% de aumento
  const maxDecrease = currentRate * 0.7; // Máximo 30% de reducción

  if (newRate > maxIncrease) {
    return { 
      isValid: false, 
      message: 'El aumento no puede ser mayor al 30% de la tarifa actual'
    };
  }

  if (newRate < maxDecrease) {
    return {
      isValid: false,
      message: 'La reducción no puede ser mayor al 30% de la tarifa actual'
    };
  }

  return { isValid: true };
}