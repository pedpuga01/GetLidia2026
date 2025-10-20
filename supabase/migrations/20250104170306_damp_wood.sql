/*
  # Configuración de Pasarelas de Pago

  1. New Tables
    - `payment_gateway_configs`
      - `id` (uuid, primary key)
      - `type` (enum: webpay, mercadopago)
      - `is_active` (boolean)
      - `credentials` (jsonb)
      - `environment` (enum: sandbox, production)
      - `created_at` (timestamptz)
      - `updated_at` (timestamptz)

  2. Security
    - Enable RLS
    - Add policies for admin access
*/

-- Crear tipos enumerados
CREATE TYPE payment_gateway_type AS ENUM ('webpay', 'mercadopago');
CREATE TYPE payment_gateway_environment AS ENUM ('sandbox', 'production');

-- Crear tabla de configuración de pasarelas
CREATE TABLE IF NOT EXISTS payment_gateway_configs (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  type payment_gateway_type NOT NULL,
  is_active boolean NOT NULL DEFAULT false,
  credentials jsonb NOT NULL DEFAULT '{}'::jsonb,
  environment payment_gateway_environment NOT NULL DEFAULT 'sandbox',
  created_at timestamptz NOT NULL DEFAULT now(),
  updated_at timestamptz NOT NULL DEFAULT now(),
  UNIQUE(type)
);

-- Habilitar Row Level Security
ALTER TABLE payment_gateway_configs ENABLE ROW LEVEL SECURITY;

-- Políticas de seguridad
CREATE POLICY "Solo administradores pueden ver configuraciones"
  ON payment_gateway_configs
  FOR SELECT
  TO authenticated
  USING (
    EXISTS (
      SELECT 1 FROM auth.users
      WHERE auth.users.id = auth.uid()
      AND auth.users.role = 'admin'
    )
  );

CREATE POLICY "Solo administradores pueden modificar configuraciones"
  ON payment_gateway_configs
  FOR ALL
  TO authenticated
  USING (
    EXISTS (
      SELECT 1 FROM auth.users
      WHERE auth.users.id = auth.uid()
      AND auth.users.role = 'admin'
    )
  );

-- Crear configuraciones iniciales
INSERT INTO payment_gateway_configs (type, is_active, credentials, environment)
VALUES 
  ('webpay', false, '{"apiKey": "", "commerceCode": "", "secretKey": ""}'::jsonb, 'sandbox'),
  ('mercadopago', false, '{"apiKey": "", "merchantId": ""}'::jsonb, 'sandbox');

-- Crear índices
CREATE INDEX idx_payment_gateway_configs_type ON payment_gateway_configs(type);
CREATE INDEX idx_payment_gateway_configs_is_active ON payment_gateway_configs(is_active);

-- Trigger para actualizar updated_at
CREATE TRIGGER update_payment_gateway_configs_updated_at
  BEFORE UPDATE ON payment_gateway_configs
  FOR EACH ROW
  EXECUTE FUNCTION update_updated_at_column();