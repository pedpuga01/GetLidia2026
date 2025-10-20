import { CalendarEvent } from '@/types/calendar';
import { mockCourses } from './mockCourses';
import { mockTeachers } from './mockTeachers';
import { mockRooms } from './mockRooms';

// Generar eventos de calendario basados en los cursos
export const mockCalendarEvents: CalendarEvent[] = mockCourses.flatMap(course => {
  const teacher = mockTeachers.find(t => t.id === course.teacherId);
  const room = mockRooms.find(r => r.id === course.room);

  return course.schedule.days.map(day => {
    const today = new Date();
    const dayIndex = ['Lunes', 'Martes', 'Miércoles', 'Jueves', 'Viernes', 'Sábado'].indexOf(day);
    const [startHour, startMinute] = course.schedule.startTime.split(':').map(Number);
    const [endHour, endMinute] = course.schedule.endTime.split(':').map(Number);

    // Ajustar la fecha al próximo día de la semana correspondiente
    const date = new Date(today);
    const currentDay = date.getDay();
    const distance = dayIndex - currentDay + 1;
    date.setDate(date.getDate() + (distance < 1 ? distance + 7 : distance));

    const start = new Date(date);
    start.setHours(startHour, startMinute, 0);

    const end = new Date(date);
    end.setHours(endHour, endMinute, 0);

    return {
      id: `${course.id}-${day}`,
      title: `${course.name} - ${teacher?.firstName} ${teacher?.lastName}`,
      start: start.toISOString(),
      end: end.toISOString(),
      courseId: course.id,
      teacherId: course.teacherId,
      roomId: course.room,
      type: 'class',
      status: 'scheduled',
    };
  });
});

// Agregar algunos eventos de mantenimiento de salas
mockCalendarEvents.push(
  {
    id: 'maintenance-1',
    title: 'Mantenimiento Sala 101',
    start: new Date(new Date().setHours(14, 0, 0)).toISOString(),
    end: new Date(new Date().setHours(16, 0, 0)).toISOString(),
    roomId: mockRooms[0].id,
    type: 'maintenance',
    status: 'scheduled',
  },
  {
    id: 'maintenance-2',
    title: 'Limpieza General',
    start: new Date(new Date().setHours(18, 0, 0)).toISOString(),
    end: new Date(new Date().setHours(20, 0, 0)).toISOString(),
    roomId: mockRooms[1].id,
    type: 'maintenance',
    status: 'scheduled',
  }
);