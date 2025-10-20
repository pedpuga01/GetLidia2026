/*
  # Esquema de Gestión de Salas

  1. Nuevas Tablas
    - `rooms`
      - `id` (uuid, primary key)
      - `name` (text)
      - `capacity` (integer)
      - `floor` (text)
      - `status` (enum)
      - `created_at` (timestamptz)
      - `updated_at` (timestamptz)

    - `room_equipment`
      - `id` (uuid, primary key)
      - `room_id` (uuid, foreign key)
      - `name` (text)
      - `description` (text, nullable)
      - `status` (enum)
      - `created_at` (timestamptz)

  2. Security
    - Enable RLS on all tables
    - Add policies for authenticated users
*/

-- Crear tipos enumerados
CREATE TYPE room_status AS ENUM ('active', 'maintenance', 'inactive');
CREATE TYPE equipment_status AS ENUM ('working', 'damaged', 'replaced');

-- Crear tabla de salas
CREATE TABLE IF NOT EXISTS rooms (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  name text NOT NULL,
  capacity integer NOT NULL CHECK (capacity > 0),
  floor text NOT NULL,
  status room_status NOT NULL DEFAULT 'active',
  notes text,
  created_at timestamptz NOT NULL DEFAULT now(),
  updated_at timestamptz NOT NULL DEFAULT now()
);

-- Crear tabla de equipamiento
CREATE TABLE IF NOT EXISTS room_equipment (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  room_id uuid NOT NULL REFERENCES rooms(id) ON DELETE CASCADE,
  name text NOT NULL,
  description text,
  status equipment_status NOT NULL DEFAULT 'working',
  created_at timestamptz NOT NULL DEFAULT now()
);

-- Habilitar Row Level Security
ALTER TABLE rooms ENABLE ROW LEVEL SECURITY;
ALTER TABLE room_equipment ENABLE ROW LEVEL SECURITY;

-- Políticas para rooms
CREATE POLICY "Usuarios autenticados pueden ver todas las salas"
  ON rooms
  FOR SELECT
  TO authenticated
  USING (true);

CREATE POLICY "Solo administradores pueden modificar salas"
  ON rooms
  FOR ALL
  TO authenticated
  USING (
    EXISTS (
      SELECT 1 FROM auth.users
      WHERE auth.users.id = auth.uid()
      AND auth.users.role = 'admin'
    )
  );

-- Políticas para room_equipment
CREATE POLICY "Usuarios autenticados pueden ver todo el equipamiento"
  ON room_equipment
  FOR SELECT
  TO authenticated
  USING (true);

CREATE POLICY "Solo administradores pueden modificar equipamiento"
  ON room_equipment
  FOR ALL
  TO authenticated
  USING (
    EXISTS (
      SELECT 1 FROM auth.users
      WHERE auth.users.id = auth.uid()
      AND auth.users.role = 'admin'
    )
  );

-- Crear índices
CREATE INDEX rooms_status_idx ON rooms(status);
CREATE INDEX room_equipment_room_id_idx ON room_equipment(room_id);