import { z } from 'zod';

// RUT validation function
export function validateRut(rut: string): boolean {
  if (!/^\d{1,2}\.\d{3}\.\d{3}-[\dkK]$/.test(rut)) {
    return false;
  }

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
}

// RUT formatting function
export function formatRut(rut: string): string {
  // Remove non-alphanumeric characters
  let clean = rut.replace(/[^0-9kK]/g, '');
  
  if (clean.length < 2) return clean;
  
  // Extract DV
  const dv = clean.slice(-1);
  const numbers = clean.slice(0, -1);
  
  // Add dots
  const formatted = numbers
    .split('')
    .reverse()
    .reduce((acc, curr, i) => {
      if (i > 0 && i % 3 === 0) acc.unshift('.');
      acc.unshift(curr);
      return acc;
    }, [] as string[])
    .join('');
  
  return `${formatted}-${dv}`;
}

// Schema for student validation
export const studentSchema = z.object({
  firstName: z.string().min(2, 'El nombre debe tener al menos 2 caracteres'),
  lastName: z.string().min(2, 'El apellido paterno debe tener al menos 2 caracteres'),
  secondLastName: z.string().min(2, 'El apellido materno debe tener al menos 2 caracteres'),
  documentId: z.string().refine(validateRut, 'RUT inválido'),
  email: z.string().email('Email inválido'),
  birthDate: z.string(),
  address: z.object({
    street: z.string().min(1, 'La calle es requerida'),
    number: z.string().min(1, 'El número es requerido'),
    unit: z.string().optional(),
    commune: z.string().min(1, 'La comuna es requerida'),
    region: z.number().min(1, 'La región es requerida')
  }),
});

// Function to validate student data
export function validateStudent(data: unknown) {
  try {
    studentSchema.parse(data);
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