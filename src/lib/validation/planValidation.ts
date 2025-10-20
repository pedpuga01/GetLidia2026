import { z } from 'zod';

// Tipos de límites que pueden tener los planes
export const LIMIT_TYPES = {
  STUDENTS: 'students',
  TEACHERS: 'teachers',
  STORAGE_GB: 'storage_gb',
  COURSES: 'courses',
  ROOMS: 'rooms',
} as const;

// Características premium que pueden tener los planes
export const PREMIUM_FEATURES = {
  STYLE_PROGRAM: 'style_program',
  ADVANCED_REPORTS: 'advanced_reports',
  API_ACCESS: 'api_access',
  CUSTOM_DOMAIN: 'custom_domain',
  WHITE_LABEL: 'white_label',
  PRIORITY_SUPPORT: 'priority_support',
} as const;

// Schema para límites del plan
const planLimitsSchema = z.object({
  [LIMIT_TYPES.STUDENTS]: z.number().min(10).max(1000),
  [LIMIT_TYPES.TEACHERS]: z.number().min(1).max(100),
  [LIMIT_TYPES.STORAGE_GB]: z.number().min(1).max(1000),
  [LIMIT_TYPES.COURSES]: z.number().min(1).max(500),
  [LIMIT_TYPES.ROOMS]: z.number().min(1).max(50),
});

// Schema para características premium
const premiumFeaturesSchema = z.object({
  [PREMIUM_FEATURES.STYLE_PROGRAM]: z.boolean(),
  [PREMIUM_FEATURES.ADVANCED_REPORTS]: z.boolean(),
  [PREMIUM_FEATURES.API_ACCESS]: z.boolean(),
  [PREMIUM_FEATURES.CUSTOM_DOMAIN]: z.boolean(),
  [PREMIUM_FEATURES.WHITE_LABEL]: z.boolean(),
  [PREMIUM_FEATURES.PRIORITY_SUPPORT]: z.boolean(),
});

// Schema para precios adicionales
const additionalPricingSchema = z.object({
  extraStudentPrice: z.number().min(0),
  extraStoragePrice: z.number().min(0),
  extraTeacherPrice: z.number().min(0),
});

// Schema principal para plan
export const planSchema = z.object({
  name: z.string().min(3).max(50),
  description: z.string().max(500),
  basePrice: z.number().min(0),
  billingCycle: z.enum(['monthly', 'yearly']),
  trialDays: z.number().min(0).max(30),
  limits: planLimitsSchema,
  features: premiumFeaturesSchema,
  additionalPricing: additionalPricingSchema,
  isActive: z.boolean(),
  order: z.number().min(0),
});

// Función para validar plan
export function validatePlan(data: unknown) {
  try {
    planSchema.parse(data);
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

// Validar límites de uso
export function validateUsageLimits(
  plan: z.infer<typeof planSchema>,
  currentUsage: Partial<z.infer<typeof planLimitsSchema>>
): { isValid: boolean; exceededLimits: string[] } {
  const exceededLimits: string[] = [];

  Object.entries(currentUsage).forEach(([key, value]) => {
    if (value && value > plan.limits[key as keyof typeof LIMIT_TYPES]) {
      exceededLimits.push(key);
    }
  });

  return {
    isValid: exceededLimits.length === 0,
    exceededLimits
  };
}