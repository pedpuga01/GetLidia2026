import { z } from 'zod';

// Tipos de eventos de seguridad
export const SECURITY_EVENT_TYPES = {
  LOGIN_SUCCESS: 'login_success',
  LOGIN_FAILURE: 'login_failure',
  PASSWORD_CHANGE: 'password_change',
  MFA_ENABLED: 'mfa_enabled',
  MFA_DISABLED: 'mfa_disabled',
  API_ACCESS: 'api_access',
  SETTINGS_CHANGE: 'settings_change',
  PERMISSION_CHANGE: 'permission_change',
} as const;

// Niveles de severidad
export const SEVERITY_LEVELS = {
  LOW: 'low',
  MEDIUM: 'medium',
  HIGH: 'high',
  CRITICAL: 'critical',
} as const;

// Schema para política de contraseñas
export const passwordPolicySchema = z.object({
  minLength: z.number().min(8).max(128),
  requireUppercase: z.boolean(),
  requireLowercase: z.boolean(),
  requireNumbers: z.boolean(),
  requireSpecialChars: z.boolean(),
  maxAge: z.number().min(0).max(365), // días
  preventReuse: z.number().min(0).max(24), // últimas contraseñas
});

// Schema para política de autenticación
export const authPolicySchema = z.object({
  mfaRequired: z.boolean(),
  mfaMethods: z.array(z.enum(['authenticator', 'sms', 'email'])),
  sessionTimeout: z.number().min(5).max(1440), // minutos
  maxLoginAttempts: z.number().min(3).max(10),
  lockoutDuration: z.number().min(5).max(1440), // minutos
});

// Schema para evento de seguridad
export const securityEventSchema = z.object({
  type: z.enum(Object.values(SECURITY_EVENT_TYPES) as [string, ...string[]]),
  severity: z.enum(Object.values(SEVERITY_LEVELS) as [string, ...string[]]),
  userId: z.string().uuid().optional(),
  academyId: z.string().uuid().optional(),
  ip: z.string().ip(),
  userAgent: z.string(),
  details: z.record(z.unknown()).optional(),
  timestamp: z.string().datetime(),
});

// Función para validar política de contraseñas
export function validatePasswordPolicy(data: unknown) {
  try {
    passwordPolicySchema.parse(data);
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

// Función para validar política de autenticación
export function validateAuthPolicy(data: unknown) {
  try {
    authPolicySchema.parse(data);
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

// Función para validar evento de seguridad
export function validateSecurityEvent(data: unknown) {
  try {
    securityEventSchema.parse(data);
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