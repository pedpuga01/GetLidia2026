/*
  # Create Courses Schema
  
  1. Creates:
     - course_type enum for group/individual courses
     - courses table with academy relationship
  2. Enables RLS and policies
  3. Adds initial test data
*/

-- Create type for course types
CREATE TYPE course_type AS ENUM ('group', 'individual');

-- Drop existing courses table if exists
DROP TABLE IF EXISTS courses CASCADE;

-- Create courses table
CREATE TABLE courses (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  academy_id uuid NOT NULL REFERENCES academies(id),
  name text NOT NULL,
  course_type course_type NOT NULL,
  teacher_id uuid REFERENCES auth.users(id),
  schedule jsonb NOT NULL,
  room text NOT NULL,
  max_students integer NOT NULL CHECK (max_students > 0),
  price integer NOT NULL CHECK (price >= 0),
  status text NOT NULL CHECK (status IN ('active', 'inactive')),
  created_at timestamptz NOT NULL DEFAULT now(),
  updated_at timestamptz NOT NULL DEFAULT now()
);

-- Enable RLS
ALTER TABLE courses ENABLE ROW LEVEL SECURITY;

-- Create RLS policies
CREATE POLICY "Users can view courses in their academy"
  ON courses FOR SELECT
  TO authenticated
  USING (
    EXISTS (
      SELECT 1 FROM academy_users au
      WHERE au.user_id = auth.uid()
      AND au.academy_id = courses.academy_id
    )
  );

CREATE POLICY "Admins can modify courses in their academy"
  ON courses FOR ALL
  TO authenticated
  USING (
    EXISTS (
      SELECT 1 FROM academy_users au
      WHERE au.user_id = auth.uid()
      AND au.academy_id = courses.academy_id
      AND au.role = 'admin'
    )
  );

-- Add test courses
DO $$ 
DECLARE
  v_academy_id uuid;
  v_teacher_id uuid;
BEGIN
  -- Get academy and teacher IDs
  SELECT id INTO v_academy_id FROM academies WHERE slug = 'ucansing';
  SELECT id INTO v_teacher_id FROM auth.users WHERE email = 'profeucansing@getlidia.com';

  -- Create test courses if they don't exist
  INSERT INTO courses (
    academy_id,
    name,
    course_type,
    teacher_id,
    schedule,
    room,
    max_students,
    price,
    status
  )
  SELECT 
    v_academy_id,
    name,
    course_type,
    v_teacher_id,
    schedule,
    room,
    max_students,
    price,
    status
  FROM (VALUES
    (
      'Inglés Básico - Mañana',
      'group'::course_type,
      '{"days": ["Lunes", "Miércoles"], "startTime": "09:00", "endTime": "10:30"}'::jsonb,
      'Sala 101',
      15,
      75000,
      'active'
    ),
    (
      'Inglés Intermedio - Tarde',
      'group'::course_type,
      '{"days": ["Martes", "Jueves"], "startTime": "15:00", "endTime": "16:30"}'::jsonb,
      'Sala 102',
      20,
      85000,
      'active'
    ),
    (
      'Preparación TOEFL - Sábados',
      'group'::course_type,
      '{"days": ["Sábado"], "startTime": "09:00", "endTime": "13:00"}'::jsonb,
      'Sala 201',
      10,
      120000,
      'active'
    )
  ) AS data(name, course_type, schedule, room, max_students, price, status)
  WHERE NOT EXISTS (
    SELECT 1 FROM courses 
    WHERE academy_id = v_academy_id AND name = data.name
  );

END $$;