/*
  # Financial Reporting Schema

  1. Views
    - payment_summaries: Aggregate payment data by period
    - student_payment_status: Student payment overview
    - payment_method_distribution: Payment method analytics
    - overdue_payment_tracking: Track overdue payments

  2. Functions
    - reconcile_payments: Compare expected vs actual payments
    - analyze_payment_trends: Analyze payment patterns
*/

-- Create payment summary view
CREATE OR REPLACE VIEW payment_summaries AS
SELECT 
  date_trunc('month', p.created_at) as period,
  p.status,
  p.payment_method,
  COUNT(*) as transaction_count,
  SUM(p.amount) as total_amount,
  COUNT(CASE WHEN p.paid_date IS NOT NULL THEN 1 END) as completed_count,
  COUNT(CASE WHEN p.status = 'overdue' THEN 1 END) as overdue_count
FROM payments p
GROUP BY 1, 2, 3;

-- Create student payment status view
CREATE OR REPLACE VIEW student_payment_status AS
SELECT 
  s.id as student_id,
  s.first_name,
  s.last_name,
  COUNT(p.id) as total_payments,
  COUNT(CASE WHEN p.status = 'paid' THEN 1 END) as paid_count,
  COUNT(CASE WHEN p.status = 'pending' THEN 1 END) as pending_count,
  COUNT(CASE WHEN p.status = 'overdue' THEN 1 END) as overdue_count,
  SUM(p.amount) as total_amount,
  SUM(CASE WHEN p.status = 'paid' THEN p.amount ELSE 0 END) as paid_amount,
  SUM(CASE WHEN p.status = 'pending' THEN p.amount ELSE 0 END) as pending_amount,
  SUM(CASE WHEN p.status = 'overdue' THEN p.amount ELSE 0 END) as overdue_amount
FROM students s
LEFT JOIN payments p ON p.student_id = s.id
GROUP BY s.id, s.first_name, s.last_name;

-- Create payment reconciliation function
CREATE OR REPLACE FUNCTION reconcile_payments(start_date date, end_date date)
RETURNS TABLE (
  category text,
  expected_amount numeric,
  received_amount numeric,
  difference numeric,
  reconciliation_status text
) AS $$
BEGIN
  RETURN QUERY
  WITH expected_payments AS (
    SELECT 
      'Monthly Tuition' as category,
      COUNT(DISTINCT s.id) * 75000 as expected_amount
    FROM students s
    WHERE s.status = 'active'
    AND s.enrollment_date <= end_date
  ),
  actual_payments AS (
    SELECT 
      SUM(amount) as received_amount
    FROM payments
    WHERE status = 'paid'
    AND created_at BETWEEN start_date AND end_date
  )
  SELECT 
    ep.category,
    ep.expected_amount,
    COALESCE(ap.received_amount, 0) as received_amount,
    COALESCE(ap.received_amount, 0) - ep.expected_amount as difference,
    CASE 
      WHEN COALESCE(ap.received_amount, 0) = ep.expected_amount THEN 'Matched'
      WHEN COALESCE(ap.received_amount, 0) > ep.expected_amount THEN 'Surplus'
      ELSE 'Deficit'
    END as reconciliation_status
  FROM expected_payments ep
  CROSS JOIN actual_payments ap;
END;
$$ LANGUAGE plpgsql;

-- Create payment trend analysis function
CREATE OR REPLACE FUNCTION analyze_payment_trends(months_back integer)
RETURNS TABLE (
  month date,
  total_payments numeric,
  payment_rate numeric,
  avg_days_to_pay numeric,
  overdue_rate numeric
) AS $$
BEGIN
  RETURN QUERY
  WITH monthly_stats AS (
    SELECT
      date_trunc('month', created_at)::date as month,
      COUNT(*) as total_payments,
      COUNT(CASE WHEN status = 'paid' THEN 1 END)::numeric / COUNT(*)::numeric * 100 as payment_rate,
      AVG(CASE 
        WHEN status = 'paid' AND paid_date IS NOT NULL 
        THEN EXTRACT(DAY FROM paid_date - created_at)
      END) as avg_days_to_pay,
      COUNT(CASE WHEN status = 'overdue' THEN 1 END)::numeric / COUNT(*)::numeric * 100 as overdue_rate
    FROM payments
    WHERE created_at >= CURRENT_DATE - (months_back || ' months')::interval
    GROUP BY 1
  )
  SELECT * FROM monthly_stats
  ORDER BY month DESC;
END;
$$ LANGUAGE plpgsql;

-- Create payment method distribution view
CREATE OR REPLACE VIEW payment_method_distribution AS
SELECT 
  payment_method,
  COUNT(*) as transaction_count,
  SUM(amount) as total_amount,
  COUNT(*)::numeric / (SELECT COUNT(*) FROM payments WHERE status = 'paid')::numeric * 100 as usage_percentage,
  AVG(amount) as average_transaction_amount
FROM payments
WHERE status = 'paid'
GROUP BY payment_method;

-- Create overdue payment tracking view
CREATE OR REPLACE VIEW overdue_payment_tracking AS
SELECT 
  s.id as student_id,
  s.first_name || ' ' || s.last_name as student_name,
  p.id as payment_id,
  p.amount,
  p.due_date,
  CURRENT_DATE - p.due_date as days_overdue,
  CASE 
    WHEN CURRENT_DATE - p.due_date <= 7 THEN 'Recent'
    WHEN CURRENT_DATE - p.due_date <= 30 THEN 'Moderate'
    ELSE 'Severe'
  END as severity
FROM payments p
JOIN students s ON s.id = p.student_id
WHERE p.status = 'overdue'
ORDER BY days_overdue DESC;

-- Create indexes for performance
CREATE INDEX IF NOT EXISTS idx_payments_created_at ON payments(created_at);
CREATE INDEX IF NOT EXISTS idx_payments_status ON payments(status);
CREATE INDEX IF NOT EXISTS idx_payments_due_date ON payments(due_date);
CREATE INDEX IF NOT EXISTS idx_payments_student_id ON payments(student_id);