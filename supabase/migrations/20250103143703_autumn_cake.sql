/*
  # Esquema de Gestión de Pagos

  1. Nuevas Tablas
    - `payments`
      - `id` (uuid, primary key)
      - `student_id` (uuid, foreign key)
      - `course_id` (uuid, foreign key)
      - `amount` (numeric)
      - `status` (enum)
      - `due_date` (date)
      - `paid_date` (date, nullable)
      - `payment_method` (enum, nullable)
      - `notes` (text, nullable)
      - `created_at` (timestamptz)
      - `updated_at` (timestamptz)

    - `payment_reminders`
      - `id` (uuid, primary key)
      - `payment_id` (uuid, foreign key)
      - `sent_date` (timestamptz)
      - `method` (enum)
      - `status` (enum)
      - `created_at` (timestamptz)

  2. Security
    - Enable RLS on all tables
    - Add policies for authenticated users
*/

-- Crear tipos enumerados
CREATE TYPE payment_status AS ENUM ('pending', 'paid', 'overdue', 'cancelled');
CREATE TYPE payment_method AS ENUM ('cash', 'transfer', 'webpay', 'mercadopago');
CREATE TYPE reminder_method AS ENUM ('email', 'whatsapp');
CREATE TYPE reminder_status AS ENUM ('sent', 'failed');

-- Crear tabla de pagos
CREATE TABLE IF NOT EXISTS payments (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  student_id uuid NOT NULL REFERENCES auth.users(id),
  course_id uuid NOT NULL,
  amount numeric NOT NULL CHECK (amount > 0),
  status payment_status NOT NULL DEFAULT 'pending',
  due_date date NOT NULL,
  paid_date date,
  payment_method payment_method,
  notes text,
  created_at timestamptz NOT NULL DEFAULT now(),
  updated_at timestamptz NOT NULL DEFAULT now()
);

-- Crear tabla de recordatorios de pago
CREATE TABLE IF NOT EXISTS payment_reminders (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  payment_id uuid NOT NULL REFERENCES payments(id),
  sent_date timestamptz NOT NULL DEFAULT now(),
  method reminder_method NOT NULL,
  status reminder_status NOT NULL DEFAULT 'sent',
  created_at timestamptz NOT NULL DEFAULT now()
);

-- Habilitar Row Level Security
ALTER TABLE payments ENABLE ROW LEVEL SECURITY;
ALTER TABLE payment_reminders ENABLE ROW LEVEL SECURITY;

-- Políticas para payments
CREATE POLICY "Usuarios autenticados pueden ver sus propios pagos"
  ON payments
  FOR SELECT
  TO authenticated
  USING (auth.uid() = student_id);

CREATE POLICY "Administradores pueden ver todos los pagos"
  ON payments
  FOR ALL
  TO authenticated
  USING (
    EXISTS (
      SELECT 1 FROM auth.users
      WHERE auth.users.id = auth.uid()
      AND auth.users.role = 'admin'
    )
  );

-- Políticas para payment_reminders
CREATE POLICY "Usuarios autenticados pueden ver sus propios recordatorios"
  ON payment_reminders
  FOR SELECT
  TO authenticated
  USING (
    EXISTS (
      SELECT 1 FROM payments
      WHERE payments.id = payment_reminders.payment_id
      AND payments.student_id = auth.uid()
    )
  );

CREATE POLICY "Administradores pueden gestionar todos los recordatorios"
  ON payment_reminders
  FOR ALL
  TO authenticated
  USING (
    EXISTS (
      SELECT 1 FROM auth.users
      WHERE auth.users.id = auth.uid()
      AND auth.users.role = 'admin'
    )
  );

-- Crear índices para mejorar el rendimiento
CREATE INDEX payments_student_id_idx ON payments(student_id);
CREATE INDEX payments_status_idx ON payments(status);
CREATE INDEX payments_due_date_idx ON payments(due_date);
CREATE INDEX payment_reminders_payment_id_idx ON payment_reminders(payment_id);