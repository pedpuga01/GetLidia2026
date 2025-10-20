/*
  # Add Professor Role and Permissions

  1. Changes
    - Add professor role to user_role enum
    - Create professor_profiles table
    - Add RLS policies for professors
    - Create necessary tables and relationships

  2. Security
    - Enable RLS on all tables
    - Add policies for professor access
    - Restrict data access by academy
*/

-- Create courses table first
CREATE TABLE IF NOT EXISTS courses (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  name text NOT NULL,
  professor_id uuid REFERENCES auth.users(id),
  schedule jsonb NOT NULL DEFAULT '[]',
  max_students integer NOT NULL DEFAULT 20,
  status text NOT NULL DEFAULT 'active',
  created_at timestamptz NOT NULL DEFAULT now(),
  updated_at timestamptz NOT NULL DEFAULT now()
);

-- Add professor to user_role enum
ALTER TYPE user_role ADD VALUE IF NOT EXISTS 'professor';

-- Create professor profiles table
CREATE TABLE IF NOT EXISTS professor_profiles (
  id uuid PRIMARY KEY REFERENCES auth.users(id),
  academy_id uuid NOT NULL REFERENCES academies(id),
  specialties text[] NOT NULL DEFAULT '{}',
  hourly_rate numeric NOT NULL DEFAULT 0,
  availability jsonb NOT NULL DEFAULT '[]',
  created_at timestamptz NOT NULL DEFAULT now(),
  updated_at timestamptz NOT NULL DEFAULT now()
);

-- Enable RLS
ALTER TABLE professor_profiles ENABLE ROW LEVEL SECURITY;
ALTER TABLE courses ENABLE ROW LEVEL SECURITY;

-- Policies for professor_profiles
CREATE POLICY "Professors can view own profile"
  ON professor_profiles
  FOR SELECT
  USING (auth.uid() = id);

CREATE POLICY "Admins can manage professor profiles"
  ON professor_profiles
  FOR ALL
  USING (
    EXISTS (
      SELECT 1 FROM academy_users au
      WHERE au.user_id = auth.uid()
      AND au.academy_id = professor_profiles.academy_id
      AND au.role = 'admin'
    )
  );

-- Policies for courses
CREATE POLICY "Professors can view own courses"
  ON courses
  FOR SELECT
  USING (
    EXISTS (
      SELECT 1 FROM professor_profiles
      WHERE id = auth.uid()
      AND professor_id = auth.uid()
    )
  );

CREATE POLICY "Admins can manage courses"
  ON courses
  FOR ALL
  USING (
    EXISTS (
      SELECT 1 FROM academy_users au
      WHERE au.user_id = auth.uid()
      AND au.role = 'admin'
    )
  );

-- Add trigger for updated_at
CREATE TRIGGER update_professor_profiles_updated_at
  BEFORE UPDATE ON professor_profiles
  FOR EACH ROW
  EXECUTE FUNCTION update_updated_at_column();

CREATE TRIGGER update_courses_updated_at
  BEFORE UPDATE ON courses
  FOR EACH ROW
  EXECUTE FUNCTION update_updated_at_column();

-- Create indexes
CREATE INDEX idx_courses_professor_id ON courses(professor_id);
CREATE INDEX idx_professor_profiles_academy_id ON professor_profiles(academy_id);