import { supabase } from './client';

// Optimizar consultas de estudiantes
export async function fetchStudentsWithRelations(academyId: string) {
  const { data, error } = await supabase
    .from('students')
    .select(`
      *,
      guardian:students!guardian_id(*),
      address:student_addresses(*),
      courses:student_courses(
        course:courses(
          id,
          name,
          schedule,
          price
        )
      ),
      discounts:student_discounts(*)
    `)
    .eq('academy_id', academyId)
    .order('last_name');

  if (error) throw error;
  return data;
}

// Optimizar consultas de pagos
export async function fetchPaymentsWithDetails(academyId: string, filters?: {
  startDate?: string;
  endDate?: string;
  status?: string;
}) {
  let query = supabase
    .from('payments')
    .select(`
      *,
      student:students!inner(
        id,
        first_name,
        last_name,
        second_last_name
      ),
      course:courses!inner(
        id,
        name
      )
    `)
    .eq('academy_id', academyId);

  if (filters?.startDate) {
    query = query.gte('created_at', filters.startDate);
  }
  if (filters?.endDate) {
    query = query.lte('created_at', filters.endDate);
  }
  if (filters?.status) {
    query = query.eq('status', filters.status);
  }

  const { data, error } = await query.order('created_at', { ascending: false });
  if (error) throw error;
  return data;
}

// Optimizar consultas de cursos
export async function fetchCoursesWithDetails(academyId: string) {
  const { data, error } = await supabase
    .from('courses')
    .select(`
      *,
      teacher:teachers!inner(
        id,
        first_name,
        last_name
      ),
      students:student_courses(
        student:students(
          id,
          first_name,
          last_name
        )
      )
    `)
    .eq('academy_id', academyId)
    .order('name');

  if (error) throw error;
  return data;
}

// Optimizar consultas de reportes
export async function fetchFinancialReport(academyId: string, startDate: string, endDate: string) {
  const { data, error } = await supabase.rpc('get_financial_report', {
    p_academy_id: academyId,
    p_start_date: startDate,
    p_end_date: endDate
  });

  if (error) throw error;
  return data;
}