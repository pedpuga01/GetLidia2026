import { describe, it, expect } from 'vitest';
import { validateStudent, validateRut, formatRut } from '@/lib/validation/studentValidation';

describe('Student Validation', () => {
  describe('RUT Validation', () => {
    it('validates correct RUT format', () => {
      expect(validateRut('12.345.678-9')).toBe(true);
      expect(validateRut('1.234.567-k')).toBe(true);
    });

    it('rejects invalid RUT format', () => {
      expect(validateRut('123456789')).toBe(false);
      expect(validateRut('12.345.678')).toBe(false);
      expect(validateRut('12.345.678-x')).toBe(false);
    });

    it('formats RUT correctly', () => {
      expect(formatRut('123456789')).toBe('12.345.678-9');
      expect(formatRut('87654321k')).toBe('8.765.432-k');
    });
  });

  describe('Student Data Validation', () => {
    it('validates complete student data', () => {
      const validStudent = {
        firstName: 'Juan',
        lastName: 'Pérez',
        secondLastName: 'González',
        documentId: '12.345.678-9',
        email: 'juan@example.com',
        birthDate: '2000-01-01',
        address: {
          street: 'Calle Principal',
          number: '123',
          commune: 'Santiago',
          region: 13
        }
      };

      const result = validateStudent(validStudent);
      expect(result.isValid).toBe(true);
      expect(result.errors).toHaveLength(0);
    });

    it('rejects invalid student data', () => {
      const invalidStudent = {
        firstName: 'J', // too short
        lastName: 'P', // too short
        documentId: '123', // invalid RUT
        email: 'not-an-email',
        birthDate: 'invalid-date'
      };

      const result = validateStudent(invalidStudent);
      expect(result.isValid).toBe(false);
      expect(result.errors.length).toBeGreaterThan(0);
    });
  });
});