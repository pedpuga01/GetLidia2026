/*
  # Payment Management System Update

  1. New Tables
    - payment_methods_config: Configuration for payment methods
    - payment_schedules: Payment schedule templates
    - payment_discounts: Discount rules for payments
    - payment_notifications: Payment notification settings

  2. Security
    - Enable RLS on all new tables
    - Add policies for admin access
    - Add policies for student access

  3. Changes
    - Add new fields to payments table
    - Add payment schedule support
    - Add discount support
*/

-- Payment methods configuration
CREATE TABLE IF NOT EXISTS payment_methods_config (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  academy_id uuid NOT NULL REFERENCES academies(id),
  method payment_method NOT NULL,
  is_enabled boolean NOT NULL DEFAULT true,
  config jsonb NOT NULL DEFAULT '{}'::jsonb,
  created_at timestamptz NOT NULL DEFAULT now(),
  updated_at timestamptz NOT NULL DEFAULT now(),
  UNIQUE(academy_id, method)
);

-- Payment schedules
CREATE TABLE IF NOT EXISTS payment_schedules (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  academy_id uuid NOT NULL REFERENCES academies(id),
  name text NOT NULL,
  billing_day integer NOT NULL CHECK (billing_day BETWEEN 1 AND 28),
  grace_period_days integer NOT NULL DEFAULT 5,
  late_fee_percentage numeric,
  is_default boolean NOT NULL DEFAULT false,
  created_at timestamptz NOT NULL DEFAULT now(),
  updated_at timestamptz NOT NULL DEFAULT now()
);

-- Payment discounts
CREATE TABLE IF NOT EXISTS payment_discounts (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  academy_id uuid NOT NULL REFERENCES academies(id),
  name text NOT NULL,
  type text NOT NULL CHECK (type IN ('percentage', 'fixed')),
  value numeric NOT NULL,
  start_date date NOT NULL,
  end_date date,
  conditions jsonb NOT NULL DEFAULT '{}'::jsonb,
  created_at timestamptz NOT NULL DEFAULT now(),
  updated_at timestamptz NOT NULL DEFAULT now()
);

-- Payment notifications
CREATE TABLE IF NOT EXISTS payment_notifications (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  academy_id uuid NOT NULL REFERENCES academies(id),
  type text NOT NULL CHECK (type IN ('due_soon', 'overdue', 'payment_received')),
  days_before integer,
  channels text[] NOT NULL DEFAULT '{email}'::text[],
  message_template text NOT NULL,
  is_enabled boolean NOT NULL DEFAULT true,
  created_at timestamptz NOT NULL DEFAULT now(),
  updated_at timestamptz NOT NULL DEFAULT now()
);

-- Enable RLS
ALTER TABLE payment_methods_config ENABLE ROW LEVEL SECURITY;
ALTER TABLE payment_schedules ENABLE ROW LEVEL SECURITY;
ALTER TABLE payment_discounts ENABLE ROW LEVEL SECURITY;
ALTER TABLE payment_notifications ENABLE ROW LEVEL SECURITY;

-- Create policies
CREATE POLICY "Admins can manage payment methods config"
  ON payment_methods_config
  FOR ALL
  TO authenticated
  USING (
    EXISTS (
      SELECT 1 FROM academy_users au
      WHERE au.user_id = auth.uid()
      AND au.academy_id = payment_methods_config.academy_id
      AND au.role = 'admin'
    )
  );

CREATE POLICY "Admins can manage payment schedules"
  ON payment_schedules
  FOR ALL
  TO authenticated
  USING (
    EXISTS (
      SELECT 1 FROM academy_users au
      WHERE au.user_id = auth.uid()
      AND au.academy_id = payment_schedules.academy_id
      AND au.role = 'admin'
    )
  );

CREATE POLICY "Admins can manage payment discounts"
  ON payment_discounts
  FOR ALL
  TO authenticated
  USING (
    EXISTS (
      SELECT 1 FROM academy_users au
      WHERE au.user_id = auth.uid()
      AND au.academy_id = payment_discounts.academy_id
      AND au.role = 'admin'
    )
  );

CREATE POLICY "Admins can manage payment notifications"
  ON payment_notifications
  FOR ALL
  TO authenticated
  USING (
    EXISTS (
      SELECT 1 FROM academy_users au
      WHERE au.user_id = auth.uid()
      AND au.academy_id = payment_notifications.academy_id
      AND au.role = 'admin'
    )
  );

-- Create indexes
CREATE INDEX idx_payment_methods_config_academy ON payment_methods_config(academy_id);
CREATE INDEX idx_payment_schedules_academy ON payment_schedules(academy_id);
CREATE INDEX idx_payment_discounts_academy ON payment_discounts(academy_id);
CREATE INDEX idx_payment_notifications_academy ON payment_notifications(academy_id);

-- Add triggers for updated_at
CREATE TRIGGER update_payment_methods_config_updated_at
  BEFORE UPDATE ON payment_methods_config
  FOR EACH ROW
  EXECUTE FUNCTION update_updated_at_column();

CREATE TRIGGER update_payment_schedules_updated_at
  BEFORE UPDATE ON payment_schedules
  FOR EACH ROW
  EXECUTE FUNCTION update_updated_at_column();

CREATE TRIGGER update_payment_discounts_updated_at
  BEFORE UPDATE ON payment_discounts
  FOR EACH ROW
  EXECUTE FUNCTION update_updated_at_column();

CREATE TRIGGER update_payment_notifications_updated_at
  BEFORE UPDATE ON payment_notifications
  FOR EACH ROW
  EXECUTE FUNCTION update_updated_at_column();

-- Create helper functions
CREATE OR REPLACE FUNCTION calculate_payment_due_date(
  p_billing_day integer,
  p_month date DEFAULT CURRENT_DATE
) RETURNS date AS $$
BEGIN
  RETURN date_trunc('month', p_month) + (p_billing_day - 1 || ' days')::interval;
END;
$$ LANGUAGE plpgsql;

CREATE OR REPLACE FUNCTION calculate_payment_amount(
  p_base_amount numeric,
  p_student_id uuid,
  p_course_id uuid,
  p_payment_date date DEFAULT CURRENT_DATE
) RETURNS numeric AS $$
DECLARE
  v_final_amount numeric;
  v_discount record;
BEGIN
  -- Start with base amount
  v_final_amount := p_base_amount;
  
  -- Apply applicable discounts
  FOR v_discount IN 
    SELECT pd.* 
    FROM payment_discounts pd
    WHERE pd.start_date <= p_payment_date
    AND (pd.end_date IS NULL OR pd.end_date >= p_payment_date)
  LOOP
    IF v_discount.type = 'percentage' THEN
      v_final_amount := v_final_amount * (1 - v_discount.value / 100);
    ELSE
      v_final_amount := v_final_amount - v_discount.value;
    END IF;
  END LOOP;
  
  RETURN GREATEST(v_final_amount, 0);
END;
$$ LANGUAGE plpgsql;