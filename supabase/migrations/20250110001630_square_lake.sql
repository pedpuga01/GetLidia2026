/*
  # Configuración de Notificaciones

  1. New Tables
    - `notification_settings`
      - `id` (uuid, primary key)
      - `academy_id` (uuid, foreign key)
      - `type` (enum)
      - `enabled` (boolean)
      - `channels` (text[])
      - `created_at` (timestamptz)
      - `updated_at` (timestamptz)

  2. Security
    - Enable RLS
    - Add policies for admins
*/

-- Crear tipo para notificaciones
CREATE TYPE notification_type AS ENUM (
  'payment_due',
  'payment_overdue',
  'payment_received',
  'class_reminder',
  'class_cancelled',
  'new_enrollment'
);

-- Crear tabla de configuración de notificaciones
CREATE TABLE IF NOT EXISTS notification_settings (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  academy_id uuid NOT NULL REFERENCES academies(id),
  type notification_type NOT NULL,
  enabled boolean NOT NULL DEFAULT true,
  channels text[] NOT NULL DEFAULT '{email}'::text[],
  created_at timestamptz NOT NULL DEFAULT now(),
  updated_at timestamptz NOT NULL DEFAULT now(),
  UNIQUE(academy_id, type)
);

-- Habilitar RLS
ALTER TABLE notification_settings ENABLE ROW LEVEL SECURITY;

-- Crear políticas
CREATE POLICY "Usuarios pueden ver configuración de notificaciones de su academia"
  ON notification_settings FOR SELECT
  TO authenticated
  USING (
    EXISTS (
      SELECT 1 FROM academy_users au
      WHERE au.user_id = auth.uid()
      AND au.academy_id = notification_settings.academy_id
    )
  );

CREATE POLICY "Admins pueden modificar configuración de notificaciones"
  ON notification_settings FOR ALL
  TO authenticated
  USING (
    EXISTS (
      SELECT 1 FROM academy_users au
      WHERE au.user_id = auth.uid()
      AND au.academy_id = notification_settings.academy_id
      AND au.role = 'admin'
    )
  );

-- Insertar configuraciones por defecto para Ucansing
INSERT INTO notification_settings (
  academy_id,
  type,
  enabled,
  channels
)
SELECT 
  id as academy_id,
  unnest(enum_range(NULL::notification_type)) as type,
  true as enabled,
  '{email}'::text[] as channels
FROM academies 
WHERE slug = 'ucansing'
ON CONFLICT (academy_id, type) DO NOTHING;