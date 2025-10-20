/*
  # Sistema de Prematrículas

  1. New Tables
    - `pre_enrollments`
      - `id` (uuid, primary key)
      - `student_info` (jsonb) - Datos del estudiante
      - `guardian_info` (jsonb, optional) - Datos del apoderado
      - `course_preference` (jsonb) - Preferencias de curso
      - `status` (enum) - Estado de la prematrícula
      - `created_at` (timestamp)
      - `updated_at` (timestamp)
    
  2. Security
    - Enable RLS on `pre_enrollments` table
    - Add policy for public inserts
    - Add policy for admin access
*/

-- Crear tipo para estado de prematrícula
CREATE TYPE pre_enrollment_status AS ENUM (
  'pending',
  'contacted',
  'converted',
  'cancelled'
);

-- Crear tabla de prematrículas
CREATE TABLE pre_enrollments (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  academy_id uuid NOT NULL REFERENCES academies(id),
  student_info jsonb NOT NULL,
  guardian_info jsonb,
  course_preference jsonb NOT NULL,
  status pre_enrollment_status NOT NULL DEFAULT 'pending',
  notes text,
  created_at timestamptz NOT NULL DEFAULT now(),
  updated_at timestamptz NOT NULL DEFAULT now()
);

-- Habilitar RLS
ALTER TABLE pre_enrollments ENABLE ROW LEVEL SECURITY;

-- Política para inserciones públicas
CREATE POLICY "Permitir inserciones públicas de prematrículas"
  ON pre_enrollments
  FOR INSERT
  TO anon
  WITH CHECK (true);

-- Política para administradores
CREATE POLICY "Administradores pueden gestionar prematrículas"
  ON pre_enrollments
  FOR ALL
  TO authenticated
  USING (
    EXISTS (
      SELECT 1 FROM academy_users au
      WHERE au.user_id = auth.uid()
      AND au.academy_id = pre_enrollments.academy_id
      AND au.role = 'admin'
    )
  );

-- Crear índices
CREATE INDEX idx_pre_enrollments_academy_id ON pre_enrollments(academy_id);
CREATE INDEX idx_pre_enrollments_status ON pre_enrollments(status);
CREATE INDEX idx_pre_enrollments_created_at ON pre_enrollments(created_at);

-- Trigger para updated_at
CREATE TRIGGER update_pre_enrollments_updated_at
  BEFORE UPDATE ON pre_enrollments
  FOR EACH ROW
  EXECUTE FUNCTION update_updated_at_column();