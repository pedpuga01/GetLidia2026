/*
  # Create Students Schema
  
  1. Creates:
     - students table with academy relationship
     - student_courses junction table
     - student_addresses table
  2. Enables RLS and policies
  3. Adds initial test data
*/

-- Drop existing tables if they exist
DROP TABLE IF EXISTS student_courses CASCADE;
DROP TABLE IF EXISTS student_addresses CASCADE;
DROP TABLE IF EXISTS students CASCADE;

-- Create students table
CREATE TABLE students (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  academy_id uuid NOT NULL REFERENCES academies(id),
  first_name text NOT NULL,
  last_name text NOT NULL,
  document_id text NOT NULL,
  email text UNIQUE NOT NULL,
  birth_date date NOT NULL,
  status text NOT NULL CHECK (status IN ('active', 'inactive')),
  has_guardian boolean NOT NULL DEFAULT false,
  guardian_id uuid REFERENCES students(id),
  is_guardian boolean NOT NULL DEFAULT false,
  enrollment_date date NOT NULL,
  created_at timestamptz NOT NULL DEFAULT now(),
  updated_at timestamptz NOT NULL DEFAULT now(),
  UNIQUE(academy_id, document_id)
);

-- Create student_courses junction table
CREATE TABLE student_courses (
  student_id uuid REFERENCES students(id) ON DELETE CASCADE,
  course_id uuid REFERENCES courses(id) ON DELETE CASCADE,
  created_at timestamptz NOT NULL DEFAULT now(),
  PRIMARY KEY (student_id, course_id)
);

-- Create student_addresses table
CREATE TABLE student_addresses (
  student_id uuid PRIMARY KEY REFERENCES students(id) ON DELETE CASCADE,
  street text NOT NULL,
  number text NOT NULL,
  unit text,
  commune text NOT NULL,
  region integer NOT NULL,
  created_at timestamptz NOT NULL DEFAULT now(),
  updated_at timestamptz NOT NULL DEFAULT now()
);

-- Enable RLS
ALTER TABLE students ENABLE ROW LEVEL SECURITY;
ALTER TABLE student_courses ENABLE ROW LEVEL SECURITY;
ALTER TABLE student_addresses ENABLE ROW LEVEL SECURITY;

-- Create RLS policies
CREATE POLICY "Users can view students in their academy"
  ON students FOR SELECT
  TO authenticated
  USING (
    EXISTS (
      SELECT 1 FROM academy_users au
      WHERE au.user_id = auth.uid()
      AND au.academy_id = students.academy_id
    )
  );

CREATE POLICY "Admins can modify students in their academy"
  ON students FOR ALL
  TO authenticated
  USING (
    EXISTS (
      SELECT 1 FROM academy_users au
      WHERE au.user_id = auth.uid()
      AND au.academy_id = students.academy_id
      AND au.role = 'admin'
    )
  );

-- Add test data
DO $$ 
DECLARE
  v_academy_id uuid;
  v_course_basic_id uuid;
  v_course_inter_id uuid;
  v_course_toefl_id uuid;
  v_guardian1_id uuid;
  v_guardian2_id uuid;
  v_guardian3_id uuid;
BEGIN
  -- Get Ucansing academy ID
  SELECT id INTO v_academy_id FROM academies WHERE slug = 'ucansing';
  
  -- Get course IDs
  SELECT id INTO v_course_basic_id FROM courses WHERE name LIKE '%Básico%' LIMIT 1;
  SELECT id INTO v_course_inter_id FROM courses WHERE name LIKE '%Intermedio%' LIMIT 1;
  SELECT id INTO v_course_toefl_id FROM courses WHERE name LIKE '%TOEFL%' LIMIT 1;

  -- Insert guardian students if they don't exist
  INSERT INTO students (
    academy_id, first_name, last_name, document_id, email, 
    birth_date, status, has_guardian, is_guardian, enrollment_date
  ) VALUES (
    v_academy_id, 'Carmen', 'Muñoz', '11.222.333-4',
    'carmen.munoz@email.com', '1982-04-25', 'active', false, true,
    '2024-01-05'
  )
  ON CONFLICT (academy_id, document_id) DO NOTHING
  RETURNING id INTO v_guardian1_id;

  INSERT INTO students (
    academy_id, first_name, last_name, document_id, email, 
    birth_date, status, has_guardian, is_guardian, enrollment_date
  ) VALUES (
    v_academy_id, 'Roberto', 'Soto', '10.111.222-3',
    'roberto.soto@email.com', '1979-09-18', 'active', false, true,
    '2024-01-08'
  )
  ON CONFLICT (academy_id, document_id) DO NOTHING
  RETURNING id INTO v_guardian2_id;

  INSERT INTO students (
    academy_id, first_name, last_name, document_id, email, 
    birth_date, status, has_guardian, is_guardian, enrollment_date
  ) VALUES (
    v_academy_id, 'Patricia', 'Vega', '13.333.444-5',
    'patricia.vega@email.com', '1983-12-10', 'active', false, true,
    '2024-01-12'
  )
  ON CONFLICT (academy_id, document_id) DO NOTHING
  RETURNING id INTO v_guardian3_id;

  -- Get guardian IDs if not inserted
  IF v_guardian1_id IS NULL THEN
    SELECT id INTO v_guardian1_id FROM students WHERE academy_id = v_academy_id AND document_id = '11.222.333-4';
  END IF;
  IF v_guardian2_id IS NULL THEN
    SELECT id INTO v_guardian2_id FROM students WHERE academy_id = v_academy_id AND document_id = '10.111.222-3';
  END IF;
  IF v_guardian3_id IS NULL THEN
    SELECT id INTO v_guardian3_id FROM students WHERE academy_id = v_academy_id AND document_id = '13.333.444-5';
  END IF;

  -- Insert children with guardians
  INSERT INTO students (
    academy_id, first_name, last_name, document_id, email,
    birth_date, status, has_guardian, guardian_id, enrollment_date
  ) VALUES
  (
    v_academy_id, 'Daniela', 'Muñoz', '23.456.789-0',
    'daniela.munoz@email.com', '2012-06-15', 'active', true, v_guardian1_id,
    '2024-01-05'
  ),
  (
    v_academy_id, 'Matías', 'Soto', '24.567.890-1',
    'matias.soto@email.com', '2013-03-22', 'active', true, v_guardian2_id,
    '2024-01-08'
  ),
  (
    v_academy_id, 'Valentina', 'Vega', '25.678.901-2',
    'valentina.vega@email.com', '2011-09-20', 'active', true, v_guardian3_id,
    '2024-01-12'
  )
  ON CONFLICT (academy_id, document_id) DO NOTHING;

  -- Insert regular adult students
  INSERT INTO students (
    academy_id, first_name, last_name, document_id, email,
    birth_date, status, has_guardian, enrollment_date
  ) VALUES
  (
    v_academy_id, 'Diego', 'Morales', '15.678.901-2',
    'diego.morales@email.com', '1992-05-12', 'active', false,
    '2024-01-15'
  ),
  (
    v_academy_id, 'Carolina', 'Pinto', '16.789.012-3',
    'carolina.pinto@email.com', '1988-10-25', 'active', false,
    '2024-01-18'
  ),
  (
    v_academy_id, 'Andrés', 'Castro', '17.890.123-4',
    'andres.castro@email.com', '1995-03-18', 'inactive', false,
    '2023-09-10'
  )
  ON CONFLICT (academy_id, document_id) DO NOTHING;

  -- Assign students to courses
  WITH student_course_data AS (
    SELECT s.id as student_id, c.id as course_id
    FROM students s
    CROSS JOIN LATERAL (
      SELECT id, name FROM courses 
      WHERE name LIKE 
        CASE 
          WHEN s.document_id IN ('23.456.789-0', '24.567.890-1', '15.678.901-2', '11.222.333-4', '10.111.222-3') THEN '%Básico%'
          WHEN s.document_id IN ('25.678.901-2', '16.789.012-3', '13.333.444-5') THEN '%Intermedio%'
          WHEN s.document_id IN ('17.890.123-4') THEN '%TOEFL%'
        END
      LIMIT 1
    ) c
    WHERE s.academy_id = v_academy_id
  )
  INSERT INTO student_courses (student_id, course_id)
  SELECT student_id, course_id FROM student_course_data
  ON CONFLICT DO NOTHING;

  -- Insert addresses for students
  INSERT INTO student_addresses (
    student_id,
    street,
    number,
    unit,
    commune,
    region
  )
  SELECT 
    s.id,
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
  FROM students s
  WHERE s.academy_id = v_academy_id
  ON CONFLICT (student_id) DO NOTHING;

END $$;