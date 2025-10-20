import { describe, it, expect } from 'vitest';
import { validatePayment, validatePaymentStatusTransition } from '@/lib/validation/paymentValidation';

describe('Payment Validation', () => {
  describe('Payment Data Validation', () => {
    it('validates complete payment data', () => {
      const validPayment = {
        studentId: '123e4567-e89b-12d3-a456-426614174000',
        courseId: '123e4567-e89b-12d3-a456-426614174001',
        amount: 75000,
        status: 'pending',
        dueDate: new Date(Date.now() + 86400000).toISOString(),
      };

      const result = validatePayment(validPayment);
      expect(result.isValid).toBe(true);
      expect(result.errors).toHaveLength(0);
    });

    it('rejects invalid payment data', () => {
      const invalidPayment = {
        studentId: 'invalid-id',
        amount: -100,
        status: 'invalid-status',
        dueDate: 'invalid-date'
      };

      const result = validatePayment(invalidPayment);
      expect(result.isValid).toBe(false);
      expect(result.errors.length).toBeGreaterThan(0);
    });
  });

  describe('Payment Status Transitions', () => {
    it('allows valid status transitions', () => {
      expect(validatePaymentStatusTransition('pending', 'paid').isValid).toBe(true);
      expect(validatePaymentStatusTransition('pending', 'overdue', 5).isValid).toBe(true);
      expect(validatePaymentStatusTransition('overdue', 'paid').isValid).toBe(true);
    });

    it('rejects invalid status transitions', () => {
      expect(validatePaymentStatusTransition('paid', 'pending').isValid).toBe(false);
      expect(validatePaymentStatusTransition('cancelled', 'paid').isValid).toBe(false);
      expect(validatePaymentStatusTransition('pending', 'overdue', 0).isValid).toBe(false);
    });
  });
});