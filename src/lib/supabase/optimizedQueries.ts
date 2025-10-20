import { supabase } from './client';
import { queryCache } from '../cache/queryCache';
import { logger } from '@/lib/bolt/logger';

export async function fetchStudentsOptimized(academyId: string) {
  const cacheKey = `students:${academyId}`;
  const cached = queryCache.get(cacheKey);
  if (cached) return cached;

  logger.debug('Fetching students from database');
  
  const { data, error } = await supabase
    .from('students')
    .select(`
      id,
      first_name,
      last_name,
      second_last_name,
      document_id,
      email,
      status,
      courses:student_courses(
        course:courses(
          id,
          name,
          schedule
        )
      )
    `)
    .eq('academy_id', academyId)
    .order('last_name');

  if (error) throw error;
  
  queryCache.set(cacheKey, data);
  return data;
}

export async function fetchPaymentsOptimized(filters: any) {
  const cacheKey = `payments:${JSON.stringify(filters)}`;
  const cached = queryCache.get(cacheKey);
  if (cached) return cached;

  logger.debug('Fetching payments from database');

  let query = supabase
    .from('payments')
    .select(`
      id,
      amount,
      status,
      due_date,
      student:students(
        id,
        first_name,
        last_name
      )
    `);

  // Aplicar filtros
  if (filters.startDate) {
    query = query.gte('created_at', filters.startDate);
  }
  if (filters.endDate) {
    query = query.lte('created_at', filters.endDate);
  }
  if (filters.status) {
    query = query.eq('status', filters.status);
  }

  const { data, error } = await query.order('created_at', { ascending: false });

  if (error) throw error;
  
  // Cache por menos tiempo si hay filtros
  const ttl = filters.status ? 2 * 60 * 1000 : 5 * 60 * 1000;
  queryCache.set(cacheKey, data, ttl);
  return data;
}