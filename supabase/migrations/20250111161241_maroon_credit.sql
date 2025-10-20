-- Create calendar_events table first
CREATE TABLE IF NOT EXISTS calendar_events (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  title text NOT NULL,
  course_id uuid REFERENCES courses(id),
  teacher_id uuid REFERENCES auth.users(id),
  room_id text NOT NULL,
  start_time timestamptz NOT NULL,
  end_time timestamptz NOT NULL,
  type text NOT NULL CHECK (type IN ('class', 'reservation', 'maintenance')),
  status text NOT NULL CHECK (status IN ('scheduled', 'cancelled', 'completed')),
  created_at timestamptz NOT NULL DEFAULT now(),
  updated_at timestamptz NOT NULL DEFAULT now()
);

-- Enable RLS on calendar_events
ALTER TABLE calendar_events ENABLE ROW LEVEL SECURITY;

-- Create RLS policies for calendar_events
CREATE POLICY "Users can view events in their academy"
  ON calendar_events FOR SELECT
  TO authenticated
  USING (
    EXISTS (
      SELECT 1 FROM courses c
      JOIN academy_users au ON au.academy_id = c.academy_id
      WHERE c.id = calendar_events.course_id
      AND au.user_id = auth.uid()
    )
  );

CREATE POLICY "Admins can manage events"
  ON calendar_events FOR ALL
  TO authenticated
  USING (
    EXISTS (
      SELECT 1 FROM courses c
      JOIN academy_users au ON au.academy_id = c.academy_id
      WHERE c.id = calendar_events.course_id
      AND au.user_id = auth.uid()
      AND au.role = 'admin'
    )
  );

-- Now create the functions for maintaining data consistency

-- 1. Function to create calendar events when creating a course
CREATE OR REPLACE FUNCTION create_calendar_events_for_course()
RETURNS TRIGGER AS $$
BEGIN
  INSERT INTO calendar_events (
    title,
    course_id,
    teacher_id,
    room_id,
    start_time,
    end_time,
    type,
    status
  )
  SELECT
    NEW.name,
    NEW.id,
    NEW.teacher_id,
    NEW.room,
    (d || ' ' || NEW.schedule->>'startTime')::timestamptz,
    (d || ' ' || NEW.schedule->>'endTime')::timestamptz,
    'class',
    'scheduled'
  FROM unnest(ARRAY(SELECT jsonb_array_elements_text(NEW.schedule->'days'))) AS d;
  
  RETURN NEW;
END;
$$ LANGUAGE plpgsql;

-- 2. Function to create payments for enrollment
CREATE OR REPLACE FUNCTION create_payments_for_enrollment()
RETURNS TRIGGER AS $$
DECLARE
  v_course record;
  v_payment_schedule record;
  v_due_date date;
  v_amount numeric;
BEGIN
  -- Get course information
  SELECT * INTO v_course FROM courses WHERE id = NEW.course_id;
  
  -- Get default payment schedule
  SELECT * INTO v_payment_schedule 
  FROM payment_schedules 
  WHERE academy_id = v_course.academy_id 
  AND is_default = true;

  -- Calculate due date
  v_due_date := calculate_payment_due_date(
    v_payment_schedule.billing_day,
    CURRENT_DATE
  );

  -- Calculate amount with applicable discounts
  v_amount := calculate_payment_amount(
    v_course.price,
    NEW.student_id,
    NEW.course_id
  );

  -- Create payment
  INSERT INTO payments (
    student_id,
    course_id,
    amount,
    status,
    due_date
  ) VALUES (
    NEW.student_id,
    NEW.course_id,
    v_amount,
    'pending',
    v_due_date
  );

  RETURN NEW;
END;
$$ LANGUAGE plpgsql;

-- 3. Function to update student status based on payments
CREATE OR REPLACE FUNCTION update_student_status_from_payments()
RETURNS TRIGGER AS $$
BEGIN
  -- If there are overdue payments, mark as inactive
  IF EXISTS (
    SELECT 1 FROM payments 
    WHERE student_id = NEW.student_id 
    AND status = 'overdue'
    AND due_date < CURRENT_DATE - INTERVAL '30 days'
  ) THEN
    UPDATE students 
    SET status = 'inactive',
        updated_at = CURRENT_TIMESTAMP
    WHERE id = NEW.student_id;
  END IF;

  RETURN NEW;
END;
$$ LANGUAGE plpgsql;

-- 4. Function to validate room availability
CREATE OR REPLACE FUNCTION validate_room_availability()
RETURNS TRIGGER AS $$
DECLARE
  v_conflicts integer;
BEGIN
  -- Check for schedule overlaps
  SELECT COUNT(*) INTO v_conflicts
  FROM courses c
  WHERE c.room = NEW.room
  AND c.id != NEW.id
  AND c.status = 'active'
  AND (
    SELECT COUNT(*)
    FROM jsonb_array_elements_text(c.schedule->'days') AS c_day,
         jsonb_array_elements_text(NEW.schedule->'days') AS n_day
    WHERE c_day = n_day
    AND (c.schedule->>'startTime')::time < (NEW.schedule->>'endTime')::time
    AND (c.schedule->>'endTime')::time > (NEW.schedule->>'startTime')::time
  ) > 0;

  IF v_conflicts > 0 THEN
    RAISE EXCEPTION 'Conflicto de horarios en la sala';
  END IF;

  RETURN NEW;
END;
$$ LANGUAGE plpgsql;

-- Create triggers
CREATE TRIGGER create_calendar_events_trigger
  AFTER INSERT ON courses
  FOR EACH ROW
  EXECUTE FUNCTION create_calendar_events_for_course();

CREATE TRIGGER create_payments_trigger
  AFTER INSERT ON student_courses
  FOR EACH ROW
  EXECUTE FUNCTION create_payments_for_enrollment();

CREATE TRIGGER update_student_status_trigger
  AFTER INSERT OR UPDATE ON payments
  FOR EACH ROW
  EXECUTE FUNCTION update_student_status_from_payments();

CREATE TRIGGER validate_room_availability_trigger
  BEFORE INSERT OR UPDATE ON courses
  FOR EACH ROW
  EXECUTE FUNCTION validate_room_availability();

-- Create indexes for query optimization
CREATE INDEX IF NOT EXISTS idx_calendar_events_course_id ON calendar_events(course_id);
CREATE INDEX IF NOT EXISTS idx_calendar_events_teacher_id ON calendar_events(teacher_id);
CREATE INDEX IF NOT EXISTS idx_calendar_events_room_id ON calendar_events(room_id);
CREATE INDEX IF NOT EXISTS idx_student_courses_student_id ON student_courses(student_id);
CREATE INDEX IF NOT EXISTS idx_student_courses_course_id ON student_courses(course_id);
CREATE INDEX IF NOT EXISTS idx_payments_student_id_status ON payments(student_id, status);
CREATE INDEX IF NOT EXISTS idx_courses_room_status ON courses(room, status);