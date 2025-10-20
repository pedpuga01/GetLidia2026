import { supabase } from '@/lib/supabase/client';
import { queryCache } from '@/lib/cache/queryCache';
import { logger } from '@/lib/bolt/logger';
import { ValidationError } from '@/lib/errors/types';

class AssociationSystem {
  private static instance: AssociationSystem;

  private constructor() {}

  static getInstance(): AssociationSystem {
    if (!AssociationSystem.instance) {
      AssociationSystem.instance = new AssociationSystem();
    }
    return AssociationSystem.instance;
  }

  // Validar capacidad de sala para curso
  async validateRoomCapacity(roomId: string, courseId: string, studentCount: number): Promise<boolean> {
    const { data: room } = await supabase
      .from('rooms')
      .select('capacity')
      .eq('id', roomId)
      .single();

    if (!room) throw new ValidationError('Sala no encontrada');
    return studentCount <= room.capacity;
  }

  // Validar disponibilidad de horario
  async validateScheduleAvailability(
    roomId: string,
    schedule: { days: string[]; startTime: string; endTime: string },
    excludeCourseId?: string
  ): Promise<boolean> {
    const { data: conflicts } = await supabase
      .from('courses')
      .select('id, schedule')
      .eq('room', roomId)
      .eq('status', 'active')
      .neq('id', excludeCourseId || '');

    if (!conflicts) return true;

    return !conflicts.some(course => {
      const courseSchedule = course.schedule;
      return schedule.days.some(day => 
        courseSchedule.days.includes(day) &&
        schedule.startTime < courseSchedule.endTime &&
        schedule.endTime > courseSchedule.startTime
      );
    });
  }

  // Asignar estudiante a curso
  async assignStudentToCourse(studentId: string, courseId: string): Promise<void> {
    // Validar capacidad del curso
    const { data: course } = await supabase
      .from('courses')
      .select('maxStudents, student_courses(count)')
      .eq('id', courseId)
      .single();

    if (!course) throw new ValidationError('Curso no encontrado');
    
    const currentStudents = course.student_courses[0].count;
    if (currentStudents >= course.maxStudents) {
      throw new ValidationError('El curso ha alcanzado su capacidad máxima');
    }

    // Crear la asignación
    const { error } = await supabase
      .from('student_courses')
      .insert({ student_id: studentId, course_id: courseId });

    if (error) throw error;

    // Invalidar caché
    queryCache.invalidate(`course:${courseId}`);
    queryCache.invalidate(`student:${studentId}`);
  }

  // Asignar profesor a curso
  async assignTeacherToCourse(teacherId: string, courseId: string): Promise<void> {
    // Validar disponibilidad del profesor
    const { data: course } = await supabase
      .from('courses')
      .select('schedule')
      .eq('id', courseId)
      .single();

    if (!course) throw new ValidationError('Curso no encontrado');

    const { data: teacherCourses } = await supabase
      .from('courses')
      .select('schedule')
      .eq('teacher_id', teacherId)
      .eq('status', 'active');

    if (teacherCourses) {
      const hasConflict = teacherCourses.some(tc => 
        course.schedule.days.some(day =>
          tc.schedule.days.includes(day) &&
          course.schedule.startTime < tc.schedule.endTime &&
          course.schedule.endTime > tc.schedule.startTime
        )
      );

      if (hasConflict) {
        throw new ValidationError('El profesor tiene conflicto de horarios');
      }
    }

    // Asignar profesor
    const { error } = await supabase
      .from('courses')
      .update({ teacher_id: teacherId })
      .eq('id', courseId);

    if (error) throw error;

    // Invalidar caché
    queryCache.invalidate(`course:${courseId}`);
    queryCache.invalidate(`teacher:${teacherId}`);
  }

  // Asignar sala a curso
  async assignRoomToCourse(roomId: string, courseId: string): Promise<void> {
    const { data: course } = await supabase
      .from('courses')
      .select('*')
      .eq('id', courseId)
      .single();

    if (!course) throw new ValidationError('Curso no encontrado');

    // Validar capacidad
    const isValidCapacity = await this.validateRoomCapacity(
      roomId,
      courseId,
      course.maxStudents
    );
    if (!isValidCapacity) {
      throw new ValidationError('La sala no tiene capacidad suficiente');
    }

    // Validar disponibilidad
    const isAvailable = await this.validateScheduleAvailability(
      roomId,
      course.schedule,
      courseId
    );
    if (!isAvailable) {
      throw new ValidationError('La sala no está disponible en ese horario');
    }

    // Asignar sala
    const { error } = await supabase
      .from('courses')
      .update({ room: roomId })
      .eq('id', courseId);

    if (error) throw error;

    // Invalidar caché
    queryCache.invalidate(`course:${courseId}`);
    queryCache.invalidate(`room:${roomId}`);
  }

  // Actualizar montos pendientes
  async updatePendingAmounts(studentId: string): Promise<void> {
    const { data: student } = await supabase
      .from('students')
      .select(`
        *,
        courses:student_courses(
          course:courses(
            id,
            price
          )
        ),
        discounts:student_discounts(*)
      `)
      .eq('id', studentId)
      .single();

    if (!student) throw new ValidationError('Estudiante no encontrado');

    // Calcular monto total
    let totalAmount = student.courses.reduce((sum, enrollment) => 
      sum + enrollment.course.price, 0
    );

    // Aplicar descuentos
    student.discounts.forEach(discount => {
      if (discount.isPercentage) {
        totalAmount *= (1 - discount.amount / 100);
      } else {
        totalAmount -= discount.amount;
      }
    });

    // Actualizar monto pendiente
    const { error } = await supabase
      .from('students')
      .update({ pendingAmount: totalAmount })
      .eq('id', studentId);

    if (error) throw error;

    // Si tiene apoderado, actualizar su monto pendiente también
    if (student.guardianId) {
      await this.updateGuardianPendingAmount(student.guardianId);
    }

    // Invalidar caché
    queryCache.invalidate(`student:${studentId}`);
  }

  // Actualizar monto pendiente del apoderado
  private async updateGuardianPendingAmount(guardianId: string): Promise<void> {
    const { data: students } = await supabase
      .from('students')
      .select('pendingAmount')
      .eq('guardianId', guardianId);

    if (!students) return;

    const totalAmount = students.reduce((sum, student) => 
      sum + (student.pendingAmount || 0), 0
    );

    const { error } = await supabase
      .from('students')
      .update({ pendingAmount: totalAmount })
      .eq('id', guardianId);

    if (error) throw error;

    // Invalidar caché
    queryCache.invalidate(`student:${guardianId}`);
  }
}

export const associationSystem = AssociationSystem.getInstance();