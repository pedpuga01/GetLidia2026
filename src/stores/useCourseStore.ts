import { create } from 'zustand';
import { Course, CourseStudent, CourseAttendance, CourseProgress } from '@/types/course';
import { supabase } from '@/lib/supabase/client';
import { validateCourse, validateScheduleOverlap } from '@/lib/validation/courseValidation';
import { handleError } from '@/lib/errors/errorHandler';

interface CourseStore {
  courses: Course[];
  students: CourseStudent[];
  attendance: CourseAttendance[];
  progress: CourseProgress[];
  isLoading: boolean;
  error: string | null;

  // Cursos
  fetchCourses: () => Promise<void>;
  addCourse: (course: Omit<Course, 'id' | 'createdAt' | 'updatedAt'>) => Promise<void>;
  updateCourse: (id: string, course: Partial<Course>) => Promise<void>;
  deleteCourse: (id: string) => Promise<void>;

  // Estudiantes
  addStudentToCourse: (courseId: string, studentId: string, level?: number) => Promise<void>;
  updateStudentLevel: (courseId: string, studentId: string, level: number) => Promise<void>;
  removeStudentFromCourse: (courseId: string, studentId: string) => Promise<void>;

  // Asistencia
  recordAttendance: (attendance: Omit<CourseAttendance, 'id' | 'createdAt' | 'updatedAt'>) => Promise<void>;
  updateAttendance: (id: string, attendance: Partial<CourseAttendance>) => Promise<void>;
  scheduleMakeupClass: (attendanceId: string, date: string) => Promise<void>;

  // Progreso
  recordProgress: (progress: Omit<CourseProgress, 'id' | 'createdAt' | 'updatedAt'>) => Promise<void>;
  updateProgress: (id: string, progress: Partial<CourseProgress>) => Promise<void>;
}

export const useCourseStore = create<CourseStore>((set, get) => ({
  courses: [],
  students: [],
  attendance: [],
  progress: [],
  isLoading: false,
  error: null,

  fetchCourses: async () => {
    set({ isLoading: true, error: null });
    try {
      const { data: courses, error: coursesError } = await supabase
        .from('courses')
        .select('*')
        .order('name');
      if (coursesError) throw coursesError;

      const { data: students, error: studentsError } = await supabase
        .from('course_students')
        .select('*');
      if (studentsError) throw studentsError;

      const { data: attendance, error: attendanceError } = await supabase
        .from('course_attendance')
        .select('*')
        .order('date', { ascending: false });
      if (attendanceError) throw attendanceError;

      const { data: progress, error: progressError } = await supabase
        .from('course_progress')
        .select('*')
        .order('date', { ascending: false });
      if (progressError) throw progressError;

      set({ 
        courses,
        students,
        attendance,
        progress
      });
    } catch (error) {
      handleError(error);
      set({ error: (error as Error).message });
    } finally {
      set({ isLoading: false });
    }
  },

  addCourse: async (course) => {
    set({ isLoading: true, error: null });
    try {
      const validation = validateCourse(course);
      if (!validation.isValid) {
        throw new Error(validation.errors.join(', '));
      }

      const hasOverlap = get().courses.some(existingCourse => 
        existingCourse.room === course.room &&
        validateScheduleOverlap(existingCourse.schedule, course.schedule)
      );

      if (hasOverlap) {
        throw new Error('Existe superposición de horarios en la sala seleccionada');
      }

      const { data, error } = await supabase
        .from('courses')
        .insert(course)
        .select()
        .single();

      if (error) throw error;
      set(state => ({
        courses: [...state.courses, data]
      }));
    } catch (error) {
      handleError(error);
      set({ error: (error as Error).message });
      throw error;
    } finally {
      set({ isLoading: false });
    }
  },

  updateCourse: async (id, course) => {
    set({ isLoading: true, error: null });
    try {
      const { data, error } = await supabase
        .from('courses')
        .update(course)
        .eq('id', id)
        .select()
        .single();

      if (error) throw error;
      set(state => ({
        courses: state.courses.map(c => c.id === id ? data : c)
      }));
    } catch (error) {
      handleError(error);
      set({ error: (error as Error).message });
      throw error;
    } finally {
      set({ isLoading: false });
    }
  },

  deleteCourse: async (id) => {
    set({ isLoading: true, error: null });
    try {
      const { error } = await supabase
        .from('courses')
        .delete()
        .eq('id', id);

      if (error) throw error;
      set(state => ({
        courses: state.courses.filter(c => c.id !== id)
      }));
    } catch (error) {
      handleError(error);
      set({ error: (error as Error).message });
      throw error;
    } finally {
      set({ isLoading: false });
    }
  },

  addStudentToCourse: async (courseId, studentId, level = 1) => {
    set({ isLoading: true, error: null });
    try {
      const { data, error } = await supabase
        .from('course_students')
        .insert({
          courseId,
          studentId,
          level,
          progress: 0
        })
        .select()
        .single();

      if (error) throw error;
      set(state => ({
        students: [...state.students, data]
      }));
    } catch (error) {
      handleError(error);
      set({ error: (error as Error).message });
      throw error;
    } finally {
      set({ isLoading: false });
    }
  },

  updateStudentLevel: async (courseId, studentId, level) => {
    set({ isLoading: true, error: null });
    try {
      const { data, error } = await supabase
        .from('course_students')
        .update({ level })
        .match({ courseId, studentId })
        .select()
        .single();

      if (error) throw error;
      set(state => ({
        students: state.students.map(s => 
          s.courseId === courseId && s.studentId === studentId ? data : s
        )
      }));
    } catch (error) {
      handleError(error);
      set({ error: (error as Error).message });
      throw error;
    } finally {
      set({ isLoading: false });
    }
  },

  removeStudentFromCourse: async (courseId, studentId) => {
    set({ isLoading: true, error: null });
    try {
      const { error } = await supabase
        .from('course_students')
        .delete()
        .match({ courseId, studentId });

      if (error) throw error;
      set(state => ({
        students: state.students.filter(s => 
          !(s.courseId === courseId && s.studentId === studentId)
        )
      }));
    } catch (error) {
      handleError(error);
      set({ error: (error as Error).message });
      throw error;
    } finally {
      set({ isLoading: false });
    }
  },

  recordAttendance: async (attendance) => {
    set({ isLoading: true, error: null });
    try {
      const { data, error } = await supabase
        .from('course_attendance')
        .insert(attendance)
        .select()
        .single();

      if (error) throw error;
      set(state => ({
        attendance: [...state.attendance, data]
      }));
    } catch (error) {
      handleError(error);
      set({ error: (error as Error).message });
      throw error;
    } finally {
      set({ isLoading: false });
    }
  },

  updateAttendance: async (id, attendance) => {
    set({ isLoading: true, error: null });
    try {
      const { data, error } = await supabase
        .from('course_attendance')
        .update(attendance)
        .eq('id', id)
        .select()
        .single();

      if (error) throw error;
      set(state => ({
        attendance: state.attendance.map(a => a.id === id ? data : a)
      }));
    } catch (error) {
      handleError(error);
      set({ error: (error as Error).message });
      throw error;
    } finally {
      set({ isLoading: false });
    }
  },

  scheduleMakeupClass: async (attendanceId, date) => {
    set({ isLoading: true, error: null });
    try {
      const { data, error } = await supabase
        .from('course_attendance')
        .update({ makeupClassDate: date })
        .eq('id', attendanceId)
        .select()
        .single();

      if (error) throw error;
      set(state => ({
        attendance: state.attendance.map(a => a.id === attendanceId ? data : a)
      }));
    } catch (error) {
      handleError(error);
      set({ error: (error as Error).message });
      throw error;
    } finally {
      set({ isLoading: false });
    }
  },

  recordProgress: async (progress) => {
    set({ isLoading: true, error: null });
    try {
      const { data, error } = await supabase
        .from('course_progress')
        .insert(progress)
        .select()
        .single();

      if (error) throw error;
      set(state => ({
        progress: [...state.progress, data]
      }));
    } catch (error) {
      handleError(error);
      set({ error: (error as Error).message });
      throw error;
    } finally {
      set({ isLoading: false });
    }
  },

  updateProgress: async (id, progress) => {
    set({ isLoading: true, error: null });
    try {
      const { data, error } = await supabase
        .from('course_progress')
        .update(progress)
        .eq('id', id)
        .select()
        .single();

      if (error) throw error;
      set(state => ({
        progress: state.progress.map(p => p.id === id ? data : p)
      }));
    } catch (error) {
      handleError(error);
      set({ error: (error as Error).message });
      throw error;
    } finally {
      set({ isLoading: false });
    }
  },
}));