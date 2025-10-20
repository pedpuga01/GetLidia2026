/*
  # Sistema Multi-tenant para GetLidia

  1. Nuevas Tablas
    - `academies`: Almacena información de las academias
    - `academy_users`: Relaciona usuarios con academias y roles
    - `pricing_plans`: Define los planes disponibles
  
  2. Seguridad
    - RLS para acceso basado en academia
    - Políticas para superadmin y admin
*/

-- Crear tipos enumerados
CREATE TYPE user_role AS ENUM ('superadmin', 'admin', 'teacher');
CREATE TYPE pricing_interval AS ENUM ('monthly', 'yearly');
CREATE TYPE academy_status AS ENUM ('active', 'inactive', 'suspended');

-- Tabla de academias
CREATE TABLE academies (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  name text NOT NULL,
  slug text UNIQUE NOT NULL,
  logo_url text,
  contact_info jsonb NOT NULL DEFAULT '{}'::jsonb,
  settings jsonb NOT NULL DEFAULT '{}'::jsonb,
  status academy_status NOT NULL DEFAULT 'active',
  pricing_plan_id uuid,
  contract_start_date timestamptz NOT NULL DEFAULT now(),
  contract_end_date timestamptz,
  created_at timestamptz NOT NULL DEFAULT now(),
  updated_at timestamptz NOT NULL DEFAULT now()
);

-- Tabla de planes de precio
CREATE TABLE pricing_plans (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  name text NOT NULL,
  description text,
  price numeric NOT NULL CHECK (price >= 0),
  interval pricing_interval NOT NULL DEFAULT 'monthly',
  features jsonb NOT NULL DEFAULT '[]'::jsonb,
  is_active boolean NOT NULL DEFAULT true,
  created_at timestamptz NOT NULL DEFAULT now(),
  updated_at timestamptz NOT NULL DEFAULT now()
);

-- Tabla de usuarios de academia
CREATE TABLE academy_users (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id uuid NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
  academy_id uuid NOT NULL REFERENCES academies(id) ON DELETE CASCADE,
  role user_role NOT NULL DEFAULT 'teacher',
  is_active boolean NOT NULL DEFAULT true,
  created_at timestamptz NOT NULL DEFAULT now(),
  updated_at timestamptz NOT NULL DEFAULT now(),
  UNIQUE(user_id, academy_id)
);

-- Agregar foreign key a academies
ALTER TABLE academies
  ADD CONSTRAINT fk_pricing_plan
  FOREIGN KEY (pricing_plan_id)
  REFERENCES pricing_plans(id);

-- Habilitar Row Level Security
ALTER TABLE academies ENABLE ROW LEVEL SECURITY;
ALTER TABLE pricing_plans ENABLE ROW LEVEL SECURITY;
ALTER TABLE academy_users ENABLE ROW LEVEL SECURITY;

-- Políticas para academies
CREATE POLICY "Superadmins pueden ver todas las academias"
  ON academies
  FOR SELECT
  TO authenticated
  USING (
    EXISTS (
      SELECT 1 FROM auth.users
      WHERE auth.users.id = auth.uid()
      AND auth.users.role = 'superadmin'
    )
  );

CREATE POLICY "Usuarios pueden ver su academia"
  ON academies
  FOR SELECT
  TO authenticated
  USING (
    EXISTS (
      SELECT 1 FROM academy_users
      WHERE academy_users.academy_id = academies.id
      AND academy_users.user_id = auth.uid()
    )
  );

-- Políticas para pricing_plans
CREATE POLICY "Superadmins pueden gestionar planes"
  ON pricing_plans
  FOR ALL
  TO authenticated
  USING (
    EXISTS (
      SELECT 1 FROM auth.users
      WHERE auth.users.id = auth.uid()
      AND auth.users.role = 'superadmin'
    )
  );

CREATE POLICY "Todos pueden ver planes activos"
  ON pricing_plans
  FOR SELECT
  TO authenticated
  USING (is_active = true);

-- Políticas para academy_users
CREATE POLICY "Superadmins pueden gestionar usuarios de academia"
  ON academy_users
  FOR ALL
  TO authenticated
  USING (
    EXISTS (
      SELECT 1 FROM auth.users
      WHERE auth.users.id = auth.uid()
      AND auth.users.role = 'superadmin'
    )
  );

CREATE POLICY "Admins pueden gestionar usuarios de su academia"
  ON academy_users
  FOR ALL
  TO authenticated
  USING (
    EXISTS (
      SELECT 1 FROM academy_users au
      WHERE au.user_id = auth.uid()
      AND au.academy_id = academy_users.academy_id
      AND au.role = 'admin'
    )
  );

-- Crear índices
CREATE INDEX idx_academies_status ON academies(status);
CREATE INDEX idx_academy_users_user_id ON academy_users(user_id);
CREATE INDEX idx_academy_users_academy_id ON academy_users(academy_id);
CREATE INDEX idx_pricing_plans_is_active ON pricing_plans(is_active);

-- Función para actualizar updated_at
CREATE OR REPLACE FUNCTION update_updated_at_column()
RETURNS TRIGGER AS $$
BEGIN
  NEW.updated_at = now();
  RETURN NEW;
END;
$$ language 'plpgsql';

-- Triggers para updated_at
CREATE TRIGGER update_academies_updated_at
  BEFORE UPDATE ON academies
  FOR EACH ROW
  EXECUTE FUNCTION update_updated_at_column();

CREATE TRIGGER update_pricing_plans_updated_at
  BEFORE UPDATE ON pricing_plans
  FOR EACH ROW
  EXECUTE FUNCTION update_updated_at_column();

CREATE TRIGGER update_academy_users_updated_at
  BEFORE UPDATE ON academy_users
  FOR EACH ROW
  EXECUTE FUNCTION update_updated_at_column();