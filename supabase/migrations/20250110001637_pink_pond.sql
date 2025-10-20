/*
  # Plantillas de Correo

  1. New Tables
    - `email_templates`
      - `id` (uuid, primary key)
      - `academy_id` (uuid, foreign key)
      - `type` (enum)
      - `subject` (text)
      - `body` (text)
      - `created_at` (timestamptz)
      - `updated_at` (timestamptz)

  2. Security
    - Enable RLS
    - Add policies for admins
*/

-- Crear tipo para plantillas
CREATE TYPE email_template_type AS ENUM (
  'welcome',
  'payment_reminder',
  'payment_confirmation',
  'class_reminder',
  'class_cancelled',
  'enrollment_confirmation'
);

-- Crear tabla de plantillas
CREATE TABLE IF NOT EXISTS email_templates (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  academy_id uuid NOT NULL REFERENCES academies(id),
  type email_template_type NOT NULL,
  subject text NOT NULL,
  body text NOT NULL,
  created_at timestamptz NOT NULL DEFAULT now(),
  updated_at timestamptz NOT NULL DEFAULT now(),
  UNIQUE(academy_id, type)
);

-- Habilitar RLS
ALTER TABLE email_templates ENABLE ROW LEVEL SECURITY;

-- Crear políticas
CREATE POLICY "Usuarios pueden ver plantillas de su academia"
  ON email_templates FOR SELECT
  TO authenticated
  USING (
    EXISTS (
      SELECT 1 FROM academy_users au
      WHERE au.user_id = auth.uid()
      AND au.academy_id = email_templates.academy_id
    )
  );

CREATE POLICY "Admins pueden modificar plantillas"
  ON email_templates FOR ALL
  TO authenticated
  USING (
    EXISTS (
      SELECT 1 FROM academy_users au
      WHERE au.user_id = auth.uid()
      AND au.academy_id = email_templates.academy_id
      AND au.role = 'admin'
    )
  );

-- Insertar plantillas por defecto para Ucansing
INSERT INTO email_templates (
  academy_id,
  type,
  subject,
  body
)
SELECT 
  id as academy_id,
  'welcome'::email_template_type,
  '¡Bienvenido/a a Ucansing!',
  'Estimado/a {student_name},\n\nBienvenido/a a Ucansing. Estamos muy contentos de tenerte con nosotros...'
FROM academies 
WHERE slug = 'ucansing'
ON CONFLICT (academy_id, type) DO NOTHING;

-- Repetir para otros tipos de plantillas
INSERT INTO email_templates (
  academy_id,
  type,
  subject,
  body
)
SELECT 
  id as academy_id,
  'payment_reminder'::email_template_type,
  'Recordatorio de Pago - Ucansing',
  'Estimado/a {student_name},\n\nTe recordamos que tienes un pago pendiente por {amount}...'
FROM academies 
WHERE slug = 'ucansing'
ON CONFLICT (academy_id, type) DO NOTHING;

-- Y así sucesivamente para cada tipo de plantilla