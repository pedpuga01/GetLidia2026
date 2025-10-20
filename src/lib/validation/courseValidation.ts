import { z } from 'zod';

// Validación de días permitidos
const VALID_DAYS = ['Lunes', 'Martes', 'Miércoles', 'Jueves', 'Viernes', 'Sábado'] as const;

// Schema para horario
const scheduleSchema = z.object({
  days: z.array(z.enum(VALID_DAYS))
    .min(1, 'Debe seleccionar al menos un día')
    .max(6, 'No puede seleccionar más de 6 días'),
  startTime: z.string()
    .regex(/^([0-1]?[0-9]|2[0-3]):[0-5][0-9]$/, 'Formato de hora inválido')
    .refine(time => {
      const [hours] = time.split(':').map(Number);
      return hours >= 8 && hours <= 21;
    }, 'Las clases deben estar entre 8:00 y 21:00'),
  endTime: z.string()
    .regex(/^([0-1]?[0-9]|2[0-3]):[0-5][0-9]$/, 'Formato de hora inválido')
}).refine(schedule => {
  const start = new Date(`1970-01-01T${schedule.startTime}`);
  const end = new Date(`1970-01-01T${schedule.endTime}`);
  return end > start;
}, 'La hora de fin debe ser posterior a la hora de inicio');

// Schema principal para curso
export const courseSchema = z.object({
  name: z.string()
    .min(5, 'El nombre debe tener al menos 5 caracteres')
    .max(100, 'El nombre no puede exceder 100 caracteres'),
  type: z.enum(['group', 'individual'], {
    errorMap: () => ({ message: 'Tipo de curso inválido' })
  }),
  teacherId: z.string().uuid('ID de profesor inválido'),
  schedule: scheduleSchema,
  room: z.string().min(1, 'La sala es requerida'),
  maxStudents: z.number()
    .int('El número de estudiantes debe ser un entero')
    .min(1, 'Debe aceptar al menos 1 estudiante')
    .max(30, 'No puede exceder 30 estudiantes'),
  price: z.number()
    .min(30000, 'El precio no puede ser menor a $30.000')
    .max(500000, 'El precio no puede exceder $500.000'),
  status: z.enum(['active', 'inactive'])
});

// Función para validar curso
export function validateCourse(data: unknown) {
  try {
    courseSchema.parse(data);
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

// Validar superposición de horarios
export function validateScheduleOverlap(
  schedule1: { days: string[]; startTime: string; endTime: string },
  schedule2: { days: string[]; startTime: string; endTime: string }
): boolean {
  // Verificar si hay días en común
  const commonDays = schedule1.days.filter(day => schedule2.days.includes(day));
  if (commonDays.length === 0) return false;

  // Convertir horarios a objetos Date para comparación
  const start1 = new Date(`1970-01-01T${schedule1.startTime}`);
  const end1 = new Date(`1970-01-01T${schedule1.endTime}`);
  const start2 = new Date(`1970-01-01T${schedule2.startTime}`);
  const end2 = new Date(`1970-01-01T${schedule2.endTime}`);

  // Verificar superposición
  return start1 < end2 && start2 < end1;
}

// Validar capacidad de sala
export function validateRoomCapacity(
  roomCapacity: number,
  courseCapacity: number
): { isValid: boolean; message?: string } {
  if (courseCapacity > roomCapacity) {
    return {
      isValid: false,
      message: `La capacidad del curso (${courseCapacity}) excede la capacidad de la sala (${roomCapacity})`
    };
  }
  return { isValid: true };
}

// Validar disponibilidad del profesor
export function validateTeacherAvailability(
  courseSchedule: { days: string[]; startTime: string; endTime: string },
  teacherAvailability: Array<{ dayOfWeek: string; startTime: string; endTime: string }>
): { isValid: boolean; message?: string } {
  for (const courseDay of courseSchedule.days) {
    const availableSlot = teacherAvailability.find(slot => 
      slot.dayOfWeek === courseDay &&
      new Date(`1970-01-01T${slot.startTime}`) <= new Date(`1970-01-01T${courseSchedule.startTime}`) &&
      new Date(`1970-01-01T${slot.endTime}`) >= new Date(`1970-01-01T${courseSchedule.endTime}`)
    );

    if (!availableSlot) {
      return {
        isValid: false,
        message: `El profesor no está disponible el ${courseDay} en el horario solicitado`
      };
    }
  }

  return { isValid: true };
}