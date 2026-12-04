insert into auth.users (
  instance_id,
  id,
  aud,
  role,
  email,
  encrypted_password,
  email_confirmed_at,
  raw_app_meta_data,
  raw_user_meta_data,
  created_at,
  updated_at,
  confirmation_token,
  recovery_token,
  email_change_token_new,
  email_change
) values (
  '00000000-0000-0000-0000-000000000000',
  '11111111-1111-4111-8111-111111111111',
  'authenticated',
  'authenticated',
  'demo@tutorly.test',
  extensions.crypt('Demo-BydHw6hym5qyD3', extensions.gen_salt('bf')),
  now(),
  '{"provider": "email", "providers": ["email"]}',
  '{"full_name": "Tutorly Team"}',
  now(),
  now(),
  '',
  '',
  '',
  ''
);

insert into auth.identities (
  id,
  user_id,
  provider_id,
  provider,
  identity_data,
  last_sign_in_at,
  created_at,
  updated_at
) values (
  gen_random_uuid(),
  '11111111-1111-4111-8111-111111111111',
  '11111111-1111-4111-8111-111111111111',
  'email',
  '{"sub": "11111111-1111-4111-8111-111111111111", "email": "demo@tutorly.test", "email_verified": true}',
  now(),
  now(),
  now()
);

insert into public.companions (user_id, name, topic, subject, voice, style, duration_minutes, is_public) values
  ('11111111-1111-4111-8111-111111111111', 'Neura the Brainy Explorer', 'How neurons work and how the brain learns new things', 'science', 'female', 'casual', 15, true),
  ('11111111-1111-4111-8111-111111111111', 'Countsy the Number Wizard', 'Derivatives and integrals explained step by step', 'maths', 'male', 'formal', 30, true),
  ('11111111-1111-4111-8111-111111111111', 'Verba the Word Builder', 'English idioms for everyday conversations', 'language', 'female', 'casual', 15, true),
  ('11111111-1111-4111-8111-111111111111', 'Memo the Time Traveller', 'Causes and turning points of the Second World War', 'history', 'male', 'formal', 20, true),
  ('11111111-1111-4111-8111-111111111111', 'Codey the Logic Hacker', 'JavaScript closures and the event loop', 'coding', 'male', 'casual', 30, true),
  ('11111111-1111-4111-8111-111111111111', 'Penny the Market Guide', 'Supply, demand and why prices go up', 'economics', 'female', 'formal', 20, true),
  ('11111111-1111-4111-8111-111111111111', 'Exam Revision Buddy', 'Probability questions for my statistics exam', 'maths', 'female', 'casual', 10, false);
