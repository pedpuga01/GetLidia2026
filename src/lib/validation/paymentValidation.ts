import { z } from 'zod';
import { PaymentStatus, PaymentMethod } from '@/types/payment';

// Constantes de validación
const MIN_PAYMENT = 5000; // Pago mínimo $5.000
const MAX_PAYMENT = 2000000; // Pago máximo $2.000.000
const MAX_CASH_PAYMENT = 500000; // Pago máximo en efectivo $500.000

// Schema para validación de pagos
export const paymentSchema = z.object({
  studentId: z.string().uuid('ID de estudiante inválido'),
  courseId: z.string().uuid('ID de curso inválido'),
  amount: z.number()
    .min(MIN_PAYMENT, `El monto debe ser mayor a ${MIN_PAYMENT}`)
    .max(MAX_PAYMENT, `El monto no puede exceder ${MAX_PAYMENT}`),
  status: z.enum(['pending', 'paid', 'overdue', 'cancelled'] as const, {
    errorMap: () => ({ message: 'Estado de pago inválido' })
  }),
  dueDate: z.string()
    .datetime({
      message: 'Fecha de vencimiento inválida'
    })
    .refine(date => new Date(date) > new Date(), {
      message: 'La fecha de vencimiento debe ser futura'
    }),
  paidDate: z.string().datetime().optional(),
  paymentMethod: z.enum(['cash', 'transfer', 'webpay', 'mercadopago'] as const, {
    errorMap: () => ({ message: 'Método de pago inválido' })
  }).optional(),
  notes: z.string().max(500, 'Las notas no pueden exceder 500 caracteres').optional(),
  // Campos adicionales para Chile
  documentType: z.enum(['boleta', 'factura']).optional(),
  documentNumber: z.string().optional(),
  bankName: z.string().optional(),
  transferNumber: z.string().optional()
}).refine(data => {
  // Validar que si está pagado tenga método de pago
  if (data.status === 'paid' && !data.paymentMethod) {
    return false;
  }
  // Validar que si es transferencia tenga banco
  if (data.paymentMethod === 'transfer' && !data.bankName) {
    return false;
  }
  return true;
}, {
  message: 'Información de pago incompleta'
});

// Función para validar pago
export function validatePayment(data: unknown) {
  try {
    paymentSchema.parse(data);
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

// Validar transición de estado de pago
export function validatePaymentStatusTransition(
  currentStatus: PaymentStatus,
  newStatus: PaymentStatus,
  daysOverdue?: number
): { isValid: boolean; message?: string } {
  const validTransitions: Record<PaymentStatus, PaymentStatus[]> = {
    pending: ['paid', 'overdue', 'cancelled'],
    paid: ['cancelled'],
    overdue: ['paid', 'cancelled'],
    cancelled: []
  };

  if (!validTransitions[currentStatus]?.includes(newStatus)) {
    return { 
      isValid: false,
      message: `No se puede cambiar el estado de ${currentStatus} a ${newStatus}`
    };
  }

  // Validaciones específicas
  if (currentStatus === 'pending' && newStatus === 'overdue') {
    if (!daysOverdue || daysOverdue < 1) {
      return {
        isValid: false,
        message: 'El pago debe tener al menos 1 día de atraso para marcarse como vencido'
      };
    }
  }

  return { isValid: true };
}

// Validar método de pago según monto
export function validatePaymentMethod(
  amount: number,
  method: PaymentMethod
): { isValid: boolean; message?: string } {
  const limits: Record<PaymentMethod, { min: number; max: number }> = {
    cash: { min: MIN_PAYMENT, max: MAX_CASH_PAYMENT },
    transfer: { min: MIN_PAYMENT, max: MAX_PAYMENT },
    webpay: { min: MIN_PAYMENT, max: MAX_PAYMENT },
    mercadopago: { min: MIN_PAYMENT, max: MAX_PAYMENT }
  };

  const limit = limits[method];
  if (!limit) {
    return { isValid: false, message: 'Método de pago no válido' };
  }

  if (amount < limit.min || amount > limit.max) {
    return {
      isValid: false,
      message: `El monto para ${method} debe estar entre $${limit.min.toLocaleString('es-CL')} y $${limit.max.toLocaleString('es-CL')}`
    };
  }

  return { isValid: true };
}

// Validar documentación de pago
export function validatePaymentDocument(
  amount: number,
  documentType?: 'boleta' | 'factura',
  documentNumber?: string
): { isValid: boolean; message?: string } {
  // Factura obligatoria para montos mayores a $500.000
  if (amount > 500000 && (!documentType || documentType !== 'factura')) {
    return {
      isValid: false,
      message: 'Se requiere factura para montos mayores a $500.000'
    };
  }

  // Validar número de documento si existe
  if (documentNumber && !/^\d{1,20}$/.test(documentNumber)) {
    return {
      isValid: false,
      message: 'Número de documento inválido'
    };
  }

  return { isValid: true };
}