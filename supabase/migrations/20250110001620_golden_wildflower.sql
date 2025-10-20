/*
  # Configuración de Academia

  1. New Tables
    - `academy_settings`
      - `id` (uuid, primary key)
      - `academy_id` (uuid, foreign key)
      - `logo_url` (text)
      - `primary_color` (text)
      - `contact_email` (text)
      - `contact_phone` (text)
      - `business_hours` (jsonb)
      - `created_at` (timestamptz)
      - `updated_at` (timestamptz)

  2. Security
    - Enable RLS
    - Add policies for admins
*/

-- Crear tabla de configuración de academia
CREATE TABLE IF NOT EXISTS academy_settings (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  academy_id uuid NOT NULL REFERENCES academies(id),
  logo_url text,
  primary_color text NOT NULL DEFAULT '#F00A28',
  contact_email text NOT NULL,
  contact_phone text NOT NULL,
  business_hours jsonb NOT NULL DEFAULT '{
    "monday": {"start": "09:00", "end": "18:00"},
    "tuesday": {"start": "09:00", "end": "18:00"},
    "wednesday": {"start": "09:00", "end": "18:00"},
    "thursday": {"start": "09:00", "end": "18:00"},
    "friday": {"start": "09:00", "end": "18:00"},
    "saturday": {"start": "09:00", "end": "13:00"}
  }'::jsonb,
  created_at timestamptz NOT NULL DEFAULT now(),
  updated_at timestamptz NOT NULL DEFAULT now(),
  UNIQUE(academy_id)
);

-- Habilitar RLS
ALTER TABLE academy_settings ENABLE ROW LEVEL SECURITY;

-- Crear políticas
CREATE POLICY "Usuarios pueden ver configuración de su academia"
  ON academy_settings FOR SELECT
  TO authenticated
  USING (
    EXISTS (
      SELECT 1 FROM academy_users au
      WHERE au.user_id = auth.uid()
      AND au.academy_id = academy_settings.academy_id
    )
  );

CREATE POLICY "Admins pueden modificar configuración de su academia"
  ON academy_settings FOR ALL
  TO authenticated
  USING (
    EXISTS (
      SELECT 1 FROM academy_users au
      WHERE au.user_id = auth.uid()
      AND au.academy_id = academy_settings.academy_id
      AND au.role = 'admin'
    )
  );

-- Insertar configuración inicial para Ucansing
INSERT INTO academy_settings (
  academy_id,
  primary_color,
  contact_email,
  contact_phone
)
SELECT 
  id,
  '#F00A28',
  'contacto@ucansing.cl',
  '+56912345678'
FROM academies 
WHERE slug = 'ucansing'
ON CONFLICT (academy_id) DO NOTHING;