/*
  # Esquema del Programa de Estilos

  1. Nuevas Tablas
    - `music_styles`: Catálogo de estilos musicales disponibles
    - `style_progress`: Seguimiento del progreso de cada alumno en los estilos
    - `style_sessions`: Registro de cada sesión de práctica
    - `style_recordings`: Grabaciones realizadas por los alumnos

  2. Seguridad
    - RLS habilitado en todas las tablas
    - Políticas específicas para profesores y alumnos

  3. Relaciones
    - style_progress -> music_styles (muchos a uno)
    - style_sessions -> style_progress (muchos a uno)
    - style_recordings -> style_progress (muchos a uno)
*/

-- Tipos enumerados
CREATE TYPE style_difficulty AS ENUM ('high', 'medium', 'low');
CREATE TYPE progress_status AS ENUM ('in_progress', 'completed', 'pending');
CREATE TYPE achievement_level AS ENUM ('L', 'ML', 'NL');

-- Tabla de estilos musicales
CREATE TABLE IF NOT EXISTS music_styles (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  name text NOT NULL,
  description text,
  difficulty style_difficulty NOT NULL DEFAULT 'medium',
  required_classes integer NOT NULL DEFAULT 5,
  created_at timestamptz NOT NULL DEFAULT now(),
  updated_at timestamptz NOT NULL DEFAULT now()
);

-- Tabla de progreso por estilo
CREATE TABLE IF NOT EXISTS style_progress (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  student_id uuid NOT NULL REFERENCES auth.users(id),
  style_id uuid NOT NULL REFERENCES music_styles(id),
  current_class integer NOT NULL DEFAULT 1,
  status progress_status NOT NULL DEFAULT 'pending',
  achievement achievement_level,
  start_date timestamptz NOT NULL DEFAULT now(),
  completion_date timestamptz,
  recording_url text,
  teacher_notes text,
  created_at timestamptz NOT NULL DEFAULT now(),
  updated_at timestamptz NOT NULL DEFAULT now(),
  UNIQUE(student_id, style_id)
);

-- Tabla de sesiones
CREATE TABLE IF NOT EXISTS style_sessions (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  progress_id uuid NOT NULL REFERENCES style_progress(id),
  session_number integer NOT NULL,
  date timestamptz NOT NULL,
  attendance boolean NOT NULL DEFAULT false,
  notes text,
  homework text,
  created_at timestamptz NOT NULL DEFAULT now(),
  updated_at timestamptz NOT NULL DEFAULT now()
);

-- Tabla de grabaciones
CREATE TABLE IF NOT EXISTS style_recordings (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  progress_id uuid NOT NULL REFERENCES style_progress(id),
  url text NOT NULL,
  recorded_at timestamptz NOT NULL DEFAULT now(),
  teacher_feedback text,
  created_at timestamptz NOT NULL DEFAULT now(),
  updated_at timestamptz NOT NULL DEFAULT now()
);

-- Habilitar Row Level Security
ALTER TABLE music_styles ENABLE ROW LEVEL SECURITY;
ALTER TABLE style_progress ENABLE ROW LEVEL SECURITY;
ALTER TABLE style_sessions ENABLE ROW LEVEL SECURITY;
ALTER TABLE style_recordings ENABLE ROW LEVEL SECURITY;

-- Políticas para music_styles
CREATE POLICY "Todos pueden ver los estilos musicales"
  ON music_styles
  FOR SELECT
  TO authenticated
  USING (true);

CREATE POLICY "Solo administradores pueden modificar estilos"
  ON music_styles
  FOR ALL
  TO authenticated
  USING (
    EXISTS (
      SELECT 1 FROM auth.users
      WHERE auth.users.id = auth.uid()
      AND auth.users.role = 'admin'
    )
  );

-- Políticas para style_progress
CREATE POLICY "Estudiantes pueden ver su propio progreso"
  ON style_progress
  FOR SELECT
  TO authenticated
  USING (student_id = auth.uid());

CREATE POLICY "Profesores pueden ver y actualizar el progreso de sus alumnos"
  ON style_progress
  FOR ALL
  TO authenticated
  USING (
    EXISTS (
      SELECT 1 FROM auth.users
      WHERE auth.users.id = auth.uid()
      AND (auth.users.role = 'teacher' OR auth.users.role = 'admin')
    )
  );

-- Políticas para style_sessions
CREATE POLICY "Estudiantes pueden ver sus propias sesiones"
  ON style_sessions
  FOR SELECT
  TO authenticated
  USING (
    EXISTS (
      SELECT 1 FROM style_progress
      WHERE style_progress.id = style_sessions.progress_id
      AND style_progress.student_id = auth.uid()
    )
  );

CREATE POLICY "Profesores pueden gestionar las sesiones"
  ON style_sessions
  FOR ALL
  TO authenticated
  USING (
    EXISTS (
      SELECT 1 FROM auth.users
      WHERE auth.users.id = auth.uid()
      AND (auth.users.role = 'teacher' OR auth.users.role = 'admin')
    )
  );

-- Políticas para style_recordings
CREATE POLICY "Estudiantes pueden ver y subir sus propias grabaciones"
  ON style_recordings
  FOR ALL
  TO authenticated
  USING (
    EXISTS (
      SELECT 1 FROM style_progress
      WHERE style_progress.id = style_recordings.progress_id
      AND style_progress.student_id = auth.uid()
    )
  );

CREATE POLICY "Profesores pueden gestionar las grabaciones"
  ON style_recordings
  FOR ALL
  TO authenticated
  USING (
    EXISTS (
      SELECT 1 FROM auth.users
      WHERE auth.users.id = auth.uid()
      AND (auth.users.role = 'teacher' OR auth.users.role = 'admin')
    )
  );

-- Índices
CREATE INDEX style_progress_student_id_idx ON style_progress(student_id);
CREATE INDEX style_progress_style_id_idx ON style_progress(style_id);
CREATE INDEX style_sessions_progress_id_idx ON style_sessions(progress_id);
CREATE INDEX style_recordings_progress_id_idx ON style_recordings(progress_id);