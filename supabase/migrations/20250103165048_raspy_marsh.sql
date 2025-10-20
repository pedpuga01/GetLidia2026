-- Crear usuarios iniciales
INSERT INTO auth.users (
  id,
  email,
  encrypted_password,
  email_confirmed_at,
  role,
  raw_app_meta_data,
  raw_user_meta_data,
  created_at,
  updated_at
) VALUES
-- Superadmin
(
  gen_random_uuid(),
  'pedro@papugamedia.com',
  crypt('superadmin123#', gen_salt('bf')),
  now(),
  'superadmin',
  '{"provider": "email", "providers": ["email"]}',
  '{"name": "Pedro Admin"}',
  now(),
  now()
),
-- Admin Ucansing
(
  gen_random_uuid(),
  'ucansing@getlidia.com',
  crypt('admin123#', gen_salt('bf')),
  now(),
  'admin',
  '{"provider": "email", "providers": ["email"]}',
  '{"name": "Admin Ucansing"}',
  now(),
  now()
),
-- Profesor Ucansing
(
  gen_random_uuid(),
  'profeucansing@getlidia.com',
  crypt('profesor123#', gen_salt('bf')),
  now(),
  'teacher',
  '{"provider": "email", "providers": ["email"]}',
  '{"name": "Profesor Ucansing"}',
  now(),
  now()
);

-- Crear academia Ucansing
INSERT INTO academies (
  name,
  slug,
  contact_info,
  status,
  contract_start_date
) VALUES (
  'Ucansing',
  'ucansing',
  '{"email": "ucansing@getlidia.com", "phone": "+56912345678", "address": "Av. Ejemplo 123"}',
  'active',
  now()
);

-- Asignar usuarios a la academia Ucansing
INSERT INTO academy_users (
  user_id,
  academy_id,
  role
)
SELECT 
  u.id,
  a.id,
  CASE 
    WHEN u.email = 'ucansing@getlidia.com' THEN 'admin'::user_role
    ELSE 'teacher'::user_role
  END
FROM auth.users u
CROSS JOIN academies a
WHERE u.email IN ('ucansing@getlidia.com', 'profeucansing@getlidia.com')
  AND a.slug = 'ucansing';