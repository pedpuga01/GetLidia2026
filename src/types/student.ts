import { z } from 'zod';

export type StudentStatus = 'active' | 'inactive';

export type Student = {
  id: string;
  academyId: string;
  firstName: string;
  lastName: string;
  secondLastName: string;
  documentId: string; // RUT
  email: string;
  phone?: string;
  birthDate: string;
  address: {
    street: string;
    number: string;
    unit?: string;
    commune: string;
    region: number;
  };
  status: StudentStatus;
  hasGuardian: boolean;
  guardianId?: string;
  isGuardian?: boolean;
  enrollmentDate: string;
  emergencyContact?: {
    name: string;
    phone: string;
    relationship: string;
  };
  notes?: string;
  courses: StudentCourse[];
  discounts: StudentDiscount[];
  createdAt: string;
  updatedAt: string;
};

export type StudentCourse = {
  id: string;
  name: string;
  basePrice: number;
  discount?: number;
  finalPrice: number;
  schedule: string;
};

export type StudentDiscount = {
  id: string;
  amount: number;
  isPercentage: boolean;
  reason: string;
  startDate: string;
  endDate?: string;
  createdAt: string;
};

// Zod schema for RUT validation
export const rutSchema = z.string().refine((rut) => {
  const rutRegex = /^\d{1,2}\.\d{3}\.\d{3}-[\dkK]$/;
  if (!rutRegex.test(rut)) return false;

  const cleanRut = rut.replace(/\./g, '').replace('-', '');
  const body = cleanRut.slice(0, -1);
  const dv = cleanRut.slice(-1).toLowerCase();
  
  let sum = 0;
  let multiplier = 2;
  
  for (let i = body.length - 1; i >= 0; i--) {
    sum += parseInt(body[i]) * multiplier;
    multiplier = multiplier === 7 ? 2 : multiplier + 1;
  }
  
  const expectedDv = 11 - (sum % 11);
  const calculatedDv = expectedDv === 11 ? '0' : expectedDv === 10 ? 'k' : expectedDv.toString();
  
  return dv === calculatedDv;
}, 'RUT inválido');

// Zod schema for student validation
export const studentSchema = z.object({
  firstName: z.string().min(2, 'El nombre debe tener al menos 2 caracteres'),
  lastName: z.string().min(2, 'El apellido debe tener al menos 2 caracteres'),
  secondLastName: z.string().min(2, 'El apellido materno debe tener al menos 2 caracteres'),
  documentId: rutSchema,
  email: z.string().email('Email inválido'),
  phone: z.string().optional(),
  birthDate: z.string(),
  address: z.object({
    street: z.string().min(1, 'La calle es requerida'),
    number: z.string().min(1, 'El número es requerido'),
    unit: z.string().optional(),
    commune: z.string().min(1, 'La comuna es requerida'),
    region: z.number().min(1, 'La región es requerida')
  }),
  hasGuardian: z.boolean(),
  guardianId: z.string().optional(),
  emergencyContact: z.object({
    name: z.string(),
    phone: z.string(),
    relationship: z.string()
  }).optional(),
  notes: z.string().optional(),
  courses: z.array(z.object({
    id: z.string(),
    discount: z.number().min(0).max(100).optional()
  }))
});