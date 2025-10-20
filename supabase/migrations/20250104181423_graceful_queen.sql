-- Add second last name and additional fields to students
ALTER TABLE students 
ADD COLUMN IF NOT EXISTS second_last_name text NOT NULL DEFAULT '',
ADD COLUMN IF NOT EXISTS phone text,
ADD COLUMN IF NOT EXISTS emergency_contact jsonb DEFAULT '{"name": "", "phone": "", "relationship": ""}'::jsonb,
ADD COLUMN IF NOT EXISTS notes text;

-- Create student discounts table
CREATE TABLE IF NOT EXISTS student_discounts (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  student_id uuid NOT NULL REFERENCES students(id) ON DELETE CASCADE,
  amount numeric NOT NULL CHECK (amount > 0),
  is_percentage boolean NOT NULL DEFAULT true,
  reason text NOT NULL,
  start_date date NOT NULL DEFAULT CURRENT_DATE,
  end_date date,
  created_at timestamptz NOT NULL DEFAULT now(),
  updated_at timestamptz NOT NULL DEFAULT now()
);

-- Create student payment preferences table
CREATE TABLE IF NOT EXISTS student_payment_preferences (
  student_id uuid PRIMARY KEY REFERENCES students(id) ON DELETE CASCADE,
  preferred_payment_method payment_method,
  auto_pay boolean NOT NULL DEFAULT false,
  billing_day integer CHECK (billing_day BETWEEN 1 AND 28),
  created_at timestamptz NOT NULL DEFAULT now(),
  updated_at timestamptz NOT NULL DEFAULT now()
);

-- Enable RLS
ALTER TABLE student_discounts ENABLE ROW LEVEL SECURITY;
ALTER TABLE student_payment_preferences ENABLE ROW LEVEL SECURITY;

-- Create RLS policies
CREATE POLICY "Users can view discounts for students in their academy"
  ON student_discounts FOR SELECT
  TO authenticated
  USING (
    EXISTS (
      SELECT 1 FROM students s
      JOIN academy_users au ON au.academy_id = s.academy_id
      WHERE s.id = student_discounts.student_id
      AND au.user_id = auth.uid()
    )
  );

CREATE POLICY "Admins can manage discounts for students in their academy"
  ON student_discounts FOR ALL
  TO authenticated
  USING (
    EXISTS (
      SELECT 1 FROM students s
      JOIN academy_users au ON au.academy_id = s.academy_id
      WHERE s.id = student_discounts.student_id
      AND au.user_id = auth.uid()
      AND au.role = 'admin'
    )
  );

-- Create indexes
CREATE INDEX idx_student_discounts_student_id ON student_discounts(student_id);
CREATE INDEX idx_student_discounts_start_date ON student_discounts(start_date);
CREATE INDEX idx_student_discounts_end_date ON student_discounts(end_date);

-- Add triggers for updated_at
CREATE TRIGGER update_student_discounts_updated_at
  BEFORE UPDATE ON student_discounts
  FOR EACH ROW
  EXECUTE FUNCTION update_updated_at_column();

CREATE TRIGGER update_student_payment_preferences_updated_at
  BEFORE UPDATE ON student_payment_preferences
  FOR EACH ROW
  EXECUTE FUNCTION update_updated_at_column();

-- Create student payment status function
CREATE OR REPLACE FUNCTION get_student_payment_status(p_student_id uuid)
RETURNS TABLE (
  total_due numeric,
  total_paid numeric,
  total_pending numeric,
  total_overdue numeric,
  payment_status text
) AS $$
BEGIN
  RETURN QUERY
  WITH payment_totals AS (
    SELECT
      SUM(CASE WHEN status = 'paid' THEN amount ELSE 0 END) as paid,
      SUM(CASE WHEN status = 'pending' THEN amount ELSE 0 END) as pending,
      SUM(CASE WHEN status = 'overdue' THEN amount ELSE 0 END) as overdue,
      SUM(amount) as total
    FROM payments
    WHERE student_id = p_student_id
  )
  SELECT
    pt.total as total_due,
    pt.paid as total_paid,
    pt.pending as total_pending,
    pt.overdue as total_overdue,
    CASE
      WHEN pt.overdue > 0 THEN 'overdue'
      WHEN pt.pending > 0 THEN 'pending'
      ELSE 'up_to_date'
    END as payment_status
  FROM payment_totals pt;
END;
$$ LANGUAGE plpgsql;

-- Generate test data for discounts
DO $$
DECLARE
  v_student_id uuid;
  v_academy_id uuid;
BEGIN
  -- Get Ucansing academy ID
  SELECT id INTO v_academy_id FROM academies WHERE slug = 'ucansing';
  
  -- Add some discounts for test students
  FOR v_student_id IN 
    SELECT id FROM students 
    WHERE academy_id = v_academy_id 
    AND has_guardian = true
  LOOP
    -- Family discount
    INSERT INTO student_discounts (
      student_id,
      amount,
      is_percentage,
      reason,
      start_date
    ) VALUES (
      v_student_id,
      10,
      true,
      'Descuento familiar',
      CURRENT_DATE
    );
  END LOOP;

  -- Add early payment discounts for some students
  INSERT INTO student_discounts (
    student_id,
    amount,
    is_percentage,
    reason,
    start_date,
    end_date
  )
  SELECT 
    id,
    5,
    true,
    'Descuento por pago anticipado',
    CURRENT_DATE,
    CURRENT_DATE + interval '3 months'
  FROM students
  WHERE academy_id = v_academy_id
  AND status = 'active'
  AND random() < 0.3;
END $$;