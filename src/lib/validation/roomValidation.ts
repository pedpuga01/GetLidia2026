import { Course } from '@/types/course';
import { mockRooms } from '@/data/mockRooms';

export function validateRoomCapacity(roomId: string, course: Course): ValidationResult {
  const errors: string[] = [];
  const room = mockRooms.find(r => r.id === roomId);

  if (!room) {
    errors.push('Sala no encontrada');
    return { isValid: false, errors };
  }

  if (course.maxStudents > room.capacity) {
    errors.push(`La sala ${room.name} no tiene capacidad suficiente para el curso ${course.name}`);
  }

  return {
    isValid: errors.length === 0,
    errors
  };
}

export function validateRoomSchedule(roomId: string, courses: Course[]): ValidationResult {
  const errors: string[] = [];
  const roomCourses = courses.filter(course => course.room === roomId);

  // Verificar superposición de horarios
  for (let i = 0; i < roomCourses.length; i++) {
    for (let j = i + 1; j < roomCourses.length; j++) {
      const course1 = roomCourses[i];
      const course2 = roomCourses[j];

      const hasOverlap = course1.schedule.days.some(day =>
        course2.schedule.days.includes(day) &&
        !(course1.schedule.endTime <= course2.schedule.startTime ||
          course2.schedule.endTime <= course1.schedule.startTime)
      );

      if (hasOverlap) {
        errors.push(`Superposición de horarios entre ${course1.name} y ${course2.name}`);
      }
    }
  }

  return {
    isValid: errors.length === 0,
    errors
  };
}

type ValidationResult = {
  isValid: boolean;
  errors: string[];
};