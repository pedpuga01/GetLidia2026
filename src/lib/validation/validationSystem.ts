import { z } from 'zod';
import { logger } from '@/lib/bolt/logger';
import { ValidationError } from '@/lib/errors/types';

export class ValidationSystem {
  private static instance: ValidationSystem;
  private schemas: Map<string, z.ZodSchema> = new Map();

  private constructor() {}

  static getInstance(): ValidationSystem {
    if (!ValidationSystem.instance) {
      ValidationSystem.instance = new ValidationSystem();
    }
    return ValidationSystem.instance;
  }

  registerSchema(name: string, schema: z.ZodSchema): void {
    this.schemas.set(name, schema);
    logger.debug(`Schema registered: ${name}`);
  }

  validate<T>(name: string, data: unknown): T {
    const schema = this.schemas.get(name);
    if (!schema) {
      throw new Error(`Schema not found: ${name}`);
    }

    try {
      return schema.parse(data) as T;
    } catch (error) {
      if (error instanceof z.ZodError) {
        throw new ValidationError(
          'Validation failed',
          { errors: error.errors }
        );
      }
      throw error;
    }
  }
}

export const validationSystem = ValidationSystem.getInstance();