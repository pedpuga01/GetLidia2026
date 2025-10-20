export type CourseType = 'group' | 'individual';
export type CourseStatus = 'active' | 'inactive';
export type AttendanceStatus = 'present' | 'justified_absence' | 'unjustified_absence';

export type Course = {
  id: string;
  name: string;
  type: CourseType;
  teacherId: string;
  schedule: {
    days: string[];
    startTime: string;
    endTime: string;
  };
  room: string;
  maxStudents: number;
  price: number;
  status: CourseStatus;
  createdAt: string;
  updatedAt: string;
};

export type CourseStudent = {
  id: string;
  courseId: string;
  studentId: string;
  level: number;
  progress: number;
  notes: string;
  createdAt: string;
  updatedAt: string;
};

export type CourseAttendance = {
  id: string;
  courseId: string;
  studentId: string;
  date: string;
  status: AttendanceStatus;
  makeupClassDate?: string;
  notes?: string;
  createdAt: string;
  updatedAt: string;
};

export type CourseProgress = {
  id: string;
  courseId: string;
  studentId: string;
  date: string;
  level: number;
  notes: string;
  createdAt: string;
  updatedAt: string;
};