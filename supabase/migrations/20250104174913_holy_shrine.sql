/*
  # Add Payment Records for Ucansing Students

  1. Creates payment records for all existing Ucansing students
  2. Adds payment history for January-March 2024
  3. Matches the financial dashboard data
  4. Includes course references for each payment
*/

DO $$ 
DECLARE
  student_record RECORD;
  course_record RECORD;
  payment_date date;
  payment_status payment_status;
  payment_method payment_method;
  v_academy_id uuid;
BEGIN
  -- Get Ucansing academy ID
  SELECT id INTO v_academy_id FROM academies WHERE slug = 'ucansing';

  -- Create payments for each student and their courses
  FOR student_record IN 
    SELECT s.id, sc.course_id 
    FROM students s
    JOIN student_courses sc ON s.id = sc.student_id
    WHERE s.academy_id = v_academy_id
  LOOP
    -- Current month payment (March)
    payment_status := CASE 
      WHEN random() < 0.7 THEN 'paid'::payment_status
      WHEN random() < 0.9 THEN 'pending'::payment_status
      ELSE 'overdue'::payment_status
    END;

    payment_method := CASE 
      WHEN random() < 0.4 THEN 'transfer'::payment_method
      WHEN random() < 0.7 THEN 'webpay'::payment_method
      WHEN random() < 0.9 THEN 'mercadopago'::payment_method
      ELSE 'cash'::payment_method
    END;

    INSERT INTO payments (
      student_id,
      course_id,
      amount,
      status,
      due_date,
      paid_date,
      payment_method,
      created_at
    ) VALUES (
      student_record.id,
      student_record.course_id,
      75000, -- Monthly fee
      payment_status,
      '2024-03-05'::date,
      CASE 
        WHEN payment_status = 'paid' 
        THEN '2024-03-0' || (floor(random() * 5 + 1)::integer)::text
        ELSE NULL 
      END::date,
      CASE 
        WHEN payment_status = 'paid' 
        THEN payment_method
        ELSE NULL 
      END,
      '2024-03-01'::timestamptz
    );

    -- Previous month payment (February)
    INSERT INTO payments (
      student_id,
      course_id,
      amount,
      status,
      due_date,
      paid_date,
      payment_method,
      created_at
    ) VALUES (
      student_record.id,
      student_record.course_id,
      75000,
      'paid',
      '2024-02-05'::date,
      ('2024-02-0' || (floor(random() * 5 + 1)::integer)::text)::date,
      (ARRAY['transfer', 'webpay', 'mercadopago', 'cash'])[floor(random() * 4 + 1)]::payment_method,
      '2024-02-01'::timestamptz
    );

    -- January payment (all paid)
    INSERT INTO payments (
      student_id,
      course_id,
      amount,
      status,
      due_date,
      paid_date,
      payment_method,
      created_at
    ) VALUES (
      student_record.id,
      student_record.course_id,
      75000,
      'paid',
      '2024-01-05'::date,
      ('2024-01-0' || (floor(random() * 5 + 1)::integer)::text)::date,
      (ARRAY['transfer', 'webpay', 'mercadopago', 'cash'])[floor(random() * 4 + 1)]::payment_method,
      '2024-01-01'::timestamptz
    );
  END LOOP;
END $$;