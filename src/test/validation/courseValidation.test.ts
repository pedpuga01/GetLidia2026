import { describe, it, expect } from 'vitest';
import { validateCourse, validateScheduleOverlap } from '@/lib/validation/courseValidation';

describe('Course Validation', () => {
  describe('Course Data Validation', () => {
    it('validates complete course data', () => {
      const validCourse = {
        name: 'Inglés Básico',
        type: 'group',
        teacherId: '123e4567-e89b-12d3-a456-426614174000',
        schedule: {
          days: ['Lunes', 'Miércoles'],
          startTime: '09:00',
          endTime: '10:30'
        },
        room: 'Sala 101',
        maxStudents: 15,
        price: 75000,
        status: 'active'
      };

      const result = validateCourse(validCourse);
      expect(result.isValid).toBe(true);
      expect(result.errors).toHaveLength(0);
    });

    it('rejects invalid course data', () => {
      const invalidCourse = {
        name: 'A', // too short
        type: 'invalid',
        schedule: {
          days: ['Invalid'],
          startTime: '25:00',
          endTime: '10:30'
        },
        maxStudents: 0,
        price: -1000
      };

      const result = validateCourse(invalidCourse);
      expect(result.isValid).toBe(false);
      expect(result.errors.length).toBeGreaterThan(0);
    });
  });

  describe('Schedule Overlap Validation', () => {
    it('detects overlapping schedules', () => {
      const schedule1 = {
        days: ['Lunes', 'Miércoles'],
        startTime: '09:00',
        endTime: '10:30'
      };

      const schedule2 = {
        days: ['Lunes', 'Viernes'],
        startTime: '10:00',
        endTime: '11:30'
      };

      expect(validateScheduleOverlap(schedule1, schedule2)).toBe(true);
    });

    it('allows non-overlapping schedules', () => {
      const schedule1 = {
        days: ['Lunes', 'Miércoles'],
        startTime: '09:00',
        endTime: '10:30'
      };

      const schedule2 = {
        days: ['Martes', 'Jueves'],
        startTime: '09:00',
        endTime: '10:30'
      };

      expect(validateScheduleOverlap(schedule1, schedule2)).toBe(false);
    });
  });
});