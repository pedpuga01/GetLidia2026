import { Course } from './course';
import { Teacher } from './teacher';

export type CalendarEvent = {
  id: string;
  title: string;
  start: string;
  end: string;
  courseId?: string;
  teacherId?: string;
  roomId?: string;
  type: 'class' | 'reservation' | 'maintenance';
  status: 'scheduled' | 'cancelled' | 'completed';
};

export type TimeSlot = {
  start: string;
  end: string;
  available: boolean;
  courseId?: string;
  teacherId?: string;
  roomId?: string;
};

export type DaySchedule = {
  date: string;
  slots: TimeSlot[];
};

export type WeekSchedule = {
  startDate: string;
  endDate: string;
  days: DaySchedule[];
};