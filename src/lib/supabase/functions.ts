import { supabase } from './client';

// Función para procesar pagos en lote
export async function processBulkPayments(payments: any[]) {
  const { data, error } = await supabase.rpc('process_bulk_payments', {
    p_payments: payments
  });

  if (error) throw error;
  return data;
}

// Función para generar reportes
export async function generateReport(type: string, params: any) {
  const { data, error } = await supabase.rpc('generate_report', {
    p_type: type,
    p_params: params
  });

  if (error) throw error;
  return data;
}

// Función para actualizar estados de pago
export async function updatePaymentStatuses() {
  const { data, error } = await supabase.rpc('update_payment_statuses');

  if (error) throw error;
  return data;
}

// Función para calcular métricas financieras
export async function calculateFinancialMetrics(academyId: string, period: string) {
  const { data, error } = await supabase.rpc('calculate_financial_metrics', {
    p_academy_id: academyId,
    p_period: period
  });

  if (error) throw error;
  return data;
}