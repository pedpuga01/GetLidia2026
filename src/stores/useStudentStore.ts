import { create } from 'zustand';
import { supabase } from '@/lib/supabase/client';
import { Student } from '@/types/student';
import { validateStudent } from '@/lib/validation/studentValidation';

interface StudentStore {
  students: Student[];
  isLoading: boolean;
  error: string | null;
  fetchStudents: () => Promise<void>;
  addStudent: (student: Omit<Student, 'id'>) => Promise<void>;
  updateStudent: (id: string, student: Partial<Student>) => Promise<void>;
  deleteStudent: (id: string) => Promise<void>;
  addDiscount: (studentId: string, discount: Omit<Student['discounts'][0], 'id'>) => Promise<void>;
  removeDiscount: (studentId: string, discountId: string) => Promise<void>;
}

export const useStudentStore = create<StudentStore>((set) => ({
  students: [],
  isLoading: false,
  error: null,

  fetchStudents: async () => {
    set({ isLoading: true, error: null });
    try {
      const { data, error } = await supabase
        .from('students')
        .select(`
          *,
          guardian:students!guardian_id(*),
          address:student_addresses(*),
          courses:student_courses(
            course:courses(*)
          ),
          discounts:student_discounts(*)
        `)
        .order('last_name');

      if (error) throw error;
      set({ students: data || [] });
    } catch (error) {
      set({ error: (error as Error).message });
    } finally {
      set({ isLoading: false });
    }
  },

  addStudent: async (student) => {
    const validation = validateStudent(student);
    if (!validation.isValid) {
      throw new Error(validation.errors.join(', '));
    }

    set({ isLoading: true, error: null });
    try {
      const { data, error } = await supabase
        .from('students')
        .insert(student)
        .select()
        .single();

      if (error) throw error;
      set(state => ({
        students: [...state.students, data]
      }));
    } catch (error) {
      set({ error: (error as Error).message });
      throw error;
    } finally {
      set({ isLoading: false });
    }
  },

  updateStudent: async (id, student) => {
    set({ isLoading: true, error: null });
    try {
      const { data, error } = await supabase
        .from('students')
        .update(student)
        .eq('id', id)
        .select()
        .single();

      if (error) throw error;
      set(state => ({
        students: state.students.map(s => s.id === id ? data : s)
      }));
    } catch (error) {
      set({ error: (error as Error).message });
      throw error;
    } finally {
      set({ isLoading: false });
    }
  },

  deleteStudent: async (id) => {
    set({ isLoading: true, error: null });
    try {
      const { error } = await supabase
        .from('students')
        .delete()
        .eq('id', id);

      if (error) throw error;
      set(state => ({
        students: state.students.filter(s => s.id !== id)
      }));
    } catch (error) {
      set({ error: (error as Error).message });
      throw error;
    } finally {
      set({ isLoading: false });
    }
  },

  addDiscount: async (studentId, discount) => {
    set({ isLoading: true, error: null });
    try {
      const { data, error } = await supabase
        .from('student_discounts')
        .insert({ ...discount, student_id: studentId })
        .select()
        .single();

      if (error) throw error;
      
      set(state => ({
        students: state.students.map(student => 
          student.id === studentId
            ? { ...student, discounts: [...student.discounts, data] }
            : student
        )
      }));
    } catch (error) {
      set({ error: (error as Error).message });
      throw error;
    } finally {
      set({ isLoading: false });
    }
  },

  removeDiscount: async (studentId, discountId) => {
    set({ isLoading: true, error: null });
    try {
      const { error } = await supabase
        .from('student_discounts')
        .delete()
        .eq('id', discountId);

      if (error) throw error;

      set(state => ({
        students: state.students.map(student =>
          student.id === studentId
            ? {
                ...student,
                discounts: student.discounts.filter(d => d.id !== discountId)
              }
            : student
        )
      }));
    } catch (error) {
      set({ error: (error as Error).message });
      throw error;
    } finally {
      set({ isLoading: false });
    }
  }
}));