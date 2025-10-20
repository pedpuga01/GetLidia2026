import { Course } from '@/types/course';
import { Teacher } from '@/types/teacher';
import { Student } from '@/types/student';
import { validateCourseTeacher, validateCourseCapacity } from './courseValidation';
import { validateRoomCapacity, validateRoomSchedule } from './roomValidation';
import { validateStudentEnrollment } from './studentValidation';

export type ValidationReport = {
  coursesWithoutTeacher: Course[];
  overloadedRooms: string[];
  underutilizedRooms: string[];
  studentsWithoutCourses: Student[];
  teachersWithLowLoad: Teacher[];
  generalErrors: string[];
};

export function generateSystemValidationReport(
  courses: Course[],
  teachers: Teacher[],
  students: Student[],
): ValidationReport {
  const report: ValidationReport = {
    coursesWithoutTeacher: [],
    overloadedRooms: [],
    underutilizedRooms: [],
    studentsWithoutCourses: [],
    teachersWithLowLoad: [],
    generalErrors: [],
  };

  // Validar cursos sin profesor
  report.coursesWithoutTeacher = courses.filter(course => 
    !teachers.some(teacher => teacher.id === course.teacherId)
  );

  // Validar salas
  const roomUsage = new Map<string, number>();
  courses.forEach(course => {
    const currentCount = roomUsage.get(course.room) || 0;
    roomUsage.set(course.room, currentCount + 1);
  });

  roomUsage.forEach((usage, roomId) => {
    if (usage > 8) { // Más de 8 cursos por sala podría indicar sobrecarga
      report.overloadedRooms.push(roomId);
    } else if (usage < 2) { // Menos de 2 cursos podría indicar subutilización
      report.underutilizedRooms.push(roomId);
    }
  });

  // Validar estudiantes sin cursos
  report.studentsWithoutCourses = students.filter(student => 
    student.courses.length === 0 && student.status === 'active'
  );

  // Validar carga horaria de profesores
  teachers.forEach(teacher => {
    const teacherCourses = courses.filter(course => course.teacherId === teacher.id);
    const totalHours = teacherCourses.reduce((total, course) => {
      const [startHour] = course.schedule.startTime.split(':').map(Number);
      const [endHour] = course.schedule.endTime.split(':').map(Number);
      return total + (endHour - startHour) * course.schedule.days.length;
    }, 0);

    if (totalHours < 10 && teacher.status === 'active') { // Menos de 10 horas semanales
      report.teachersWithLowLoad.push(teacher);
    }
  });

  return report;
}

export function validateSystemIntegrity(
  courses: Course[],
  teachers: Teacher[],
  students: Student[],
): string[] {
  const errors: string[] = [];

  // Validar relaciones profesor-curso
  courses.forEach(course => {
    const teacher = teachers.find(t => t.id === course.teacherId);
    if (teacher) {
      const validation = validateCourseTeacher(course, teacher);
      errors.push(...validation.errors);
    }
  });

  // Validar capacidad de salas y horarios
  const uniqueRooms = [...new Set(courses.map(c => c.room))];
  uniqueRooms.forEach(roomId => {
    const roomValidation = validateRoomSchedule(roomId, courses);
    errors.push(...roomValidation.errors);
  });

  // Validar matrículas de estudiantes
  students.forEach(student => {
    student.courses.forEach(course => {
      const fullCourse = courses.find(c => c.id === course.id);
      if (fullCourse) {
        const enrolledStudents = students.filter(s => 
          s.courses.some(c => c.id === course.id)
        );
        const validation = validateStudentEnrollment(student, fullCourse, enrolledStudents);
        errors.push(...validation.errors);
      }
    });
  });

  return errors;
}