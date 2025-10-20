import { Course } from './course';
import { Student } from './student';

export type ProfessorProfile = {
  id: string;
  academyId: string;
  specialties: string[];
  hourlyRate: number;
  availability: TimeSlot[];
  createdAt: string;
  updatedAt: string;
};

export type TimeSlot = {
  dayOfWeek: 'monday' | 'tuesday' | 'wednesday' | 'thursday' | 'friday' | 'saturday';
  startTime: string;
  endTime: string;
};

export type ProfessorStats = {
  totalStudents: number;
  totalCourses: number;
  averageAttendance: number;
  upcomingClasses: number;
};

export type ProfessorDashboardData = {
  profile: ProfessorProfile;
  stats: ProfessorStats;
  courses: Course[];
  students: Student[];
};