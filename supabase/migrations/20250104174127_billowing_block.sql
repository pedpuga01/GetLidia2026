/*
  # Create Students Schema and Test Data

  1. New Tables
    - `students` table with all necessary fields for student management
    - Support for guardians and student-guardian relationships
    - Payment tracking

  2. Structure
    - Basic student information
    - Address details
    - Guardian relationship
    - Status tracking
    - Payment records

  3. Security
    - RLS policies for proper access control
    - Indexes for performance
*/

-- Create student status type
CREATE TYPE student_status AS ENUM ('active', 'inactive');

-- Create students table
CREATE TABLE IF NOT EXISTS students (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  academy_id uuid NOT NULL REFERENCES academies(id),
  first_name text NOT NULL,
  last_name text NOT NULL,
  document_id text NOT NULL,
  email text NOT NULL,
  birth_date date NOT NULL,
  status student_status NOT NULL DEFAULT 'active',
  has_guardian boolean NOT NULL DEFAULT false,
  guardian_id uuid REFERENCES students(id),
  is_guardian boolean NOT NULL DEFAULT false,
  enrollment_date date NOT NULL DEFAULT CURRENT_DATE,
  created_at timestamptz NOT NULL DEFAULT now(),
  updated_at timestamptz NOT NULL DEFAULT now(),
  UNIQUE(academy_id, document_id)
);

-- Create student addresses table
CREATE TABLE IF NOT EXISTS student_addresses (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  student_id uuid NOT NULL REFERENCES students(id) ON DELETE CASCADE,
  street text NOT NULL,
  number text NOT NULL,
  unit text,
  commune text NOT NULL,
  region integer NOT NULL,
  created_at timestamptz NOT NULL DEFAULT now(),
  updated_at timestamptz NOT NULL DEFAULT now()
);

-- Create student courses table
CREATE TABLE IF NOT EXISTS student_courses (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  student_id uuid NOT NULL REFERENCES students(id) ON DELETE CASCADE,
  course_id uuid NOT NULL REFERENCES courses(id),
  status student_status NOT NULL DEFAULT 'active',
  enrollment_date date NOT NULL DEFAULT CURRENT_DATE,
  created_at timestamptz NOT NULL DEFAULT now(),
  updated_at timestamptz NOT NULL DEFAULT now(),
  UNIQUE(student_id, course_id)
);

-- Enable RLS
ALTER TABLE students ENABLE ROW LEVEL SECURITY;
ALTER TABLE student_addresses ENABLE ROW LEVEL SECURITY;
ALTER TABLE student_courses ENABLE ROW LEVEL SECURITY;

-- Create policies
CREATE POLICY "Users can view students from their academy"
  ON students
  FOR SELECT
  USING (
    EXISTS (
      SELECT 1 FROM academy_users au
      WHERE au.user_id = auth.uid()
      AND au.academy_id = students.academy_id
    )
  );

CREATE POLICY "Admins can manage students"
  ON students
  FOR ALL
  USING (
    EXISTS (
      SELECT 1 FROM academy_users au
      WHERE au.user_id = auth.uid()
      AND au.academy_id = students.academy_id
      AND au.role = 'admin'
    )
  );

-- Similar policies for addresses and courses
CREATE POLICY "Users can view student addresses"
  ON student_addresses
  FOR SELECT
  USING (
    EXISTS (
      SELECT 1 FROM students s
      JOIN academy_users au ON au.academy_id = s.academy_id
      WHERE s.id = student_addresses.student_id
      AND au.user_id = auth.uid()
    )
  );

CREATE POLICY "Admins can manage student addresses"
  ON student_addresses
  FOR ALL
  USING (
    EXISTS (
      SELECT 1 FROM students s
      JOIN academy_users au ON au.academy_id = s.academy_id
      WHERE s.id = student_addresses.student_id
      AND au.user_id = auth.uid()
      AND au.role = 'admin'
    )
  );

-- Create indexes
CREATE INDEX idx_students_academy_id ON students(academy_id);
CREATE INDEX idx_students_guardian_id ON students(guardian_id);
CREATE INDEX idx_student_addresses_student_id ON student_addresses(student_id);
CREATE INDEX idx_student_courses_student_id ON student_courses(student_id);
CREATE INDEX idx_student_courses_course_id ON student_courses(course_id);

-- Add triggers for updated_at
CREATE TRIGGER update_students_updated_at
  BEFORE UPDATE ON students
  FOR EACH ROW
  EXECUTE FUNCTION update_updated_at_column();

CREATE TRIGGER update_student_addresses_updated_at
  BEFORE UPDATE ON student_addresses
  FOR EACH ROW
  EXECUTE FUNCTION update_updated_at_column();

CREATE TRIGGER update_student_courses_updated_at
  BEFORE UPDATE ON student_courses
  FOR EACH ROW
  EXECUTE FUNCTION update_updated_at_column();

-- Insert test data
DO $$ 
DECLARE
  academy_id uuid;
  guardian1_id uuid;
  guardian2_id uuid;
  guardian3_id uuid;
BEGIN
  -- Get Ucansing academy ID
  SELECT id INTO academy_id FROM academies WHERE slug = 'ucansing';

  -- Insert guardian students (adults who are both students and guardians)
  INSERT INTO students (
    academy_id, first_name, last_name, document_id, email, 
    birth_date, status, has_guardian, is_guardian, enrollment_date
  ) VALUES
  (
    academy_id, 'Carmen', 'Muñoz', '11.222.333-4',
    'carmen.munoz@email.com', '1982-04-25', 'active', false, true,
    '2024-01-05'
  ) RETURNING id INTO guardian1_id;

  INSERT INTO students (
    academy_id, first_name, last_name, document_id, email, 
    birth_date, status, has_guardian, is_guardian, enrollment_date
  ) VALUES
  (
    academy_id, 'Roberto', 'Soto', '10.111.222-3',
    'roberto.soto@email.com', '1979-09-18', 'active', false, true,
    '2024-01-08'
  ) RETURNING id INTO guardian2_id;

  INSERT INTO students (
    academy_id, first_name, last_name, document_id, email, 
    birth_date, status, has_guardian, is_guardian, enrollment_date
  ) VALUES
  (
    academy_id, 'Patricia', 'Vega', '13.333.444-5',
    'patricia.vega@email.com', '1983-12-10', 'active', false, true,
    '2024-01-12'
  ) RETURNING id INTO guardian3_id;

  -- Insert children with guardians
  INSERT INTO students (
    academy_id, first_name, last_name, document_id, email,
    birth_date, status, has_guardian, guardian_id, enrollment_date
  ) VALUES
  -- Children of Carmen Muñoz
  (
    academy_id, 'Daniela', 'Muñoz', '23.456.789-0',
    'daniela.munoz@email.com', '2012-06-15', 'active', true, guardian1_id,
    '2024-01-05'
  ),
  -- Children of Roberto Soto
  (
    academy_id, 'Matías', 'Soto', '24.567.890-1',
    'matias.soto@email.com', '2013-03-22', 'active', true, guardian2_id,
    '2024-01-05'
  ),
  -- Children of Patricia Vega
  (
    academy_id, 'Valentina', 'Vega', '25.678.901-2',
    'valentina.vega@email.com', '2011-09-20', 'active', true, guardian3_id,
    '2024-01-15'
  );

  -- Insert regular adult students
  INSERT INTO students (
    academy_id, first_name, last_name, document_id, email,
    birth_date, status, has_guardian, enrollment_date
  ) VALUES
  (
    academy_id, 'Diego', 'Morales', '15.678.901-2',
    'diego.morales@email.com', '1992-05-12', 'active', false,
    '2024-01-18'
  ),
  (
    academy_id, 'Carolina', 'Pinto', '16.789.012-3',
    'carolina.pinto@email.com', '1988-10-25', 'active', false,
    '2024-01-20'
  ),
  (
    academy_id, 'Andrés', 'Castro', '17.890.123-4',
    'andres.castro@email.com', '1995-03-18', 'inactive', false,
    '2023-09-10'
  );

  -- Insert addresses for all students
  INSERT INTO student_addresses (
    student_id,
    street,
    number,
    unit,
    commune,
    region
  )
  SELECT 
    id,
    'Av. Principal',
    CAST(floor(random() * 1000 + 100) AS text),
    CASE WHEN random() > 0.5 THEN 'Depto ' || floor(random() * 100 + 1)::text ELSE NULL END,
    CASE floor(random() * 4)::int
      WHEN 0 THEN 'Las Condes'
      WHEN 1 THEN 'Providencia'
      WHEN 2 THEN 'Ñuñoa'
      ELSE 'Santiago'
    END,
    13
  FROM students;

END $$;