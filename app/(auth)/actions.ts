'use server';

import { createClient } from '@/lib/supabase/server';
import { AuthState } from '@/lib/types';
import { signUpSchema, type SignUpInput } from '@/lib/validations';
import { headers } from 'next/headers';
import z from 'zod';

export const signUp = async (values: SignUpInput): Promise<AuthState> => {
  const parsed = signUpSchema.safeParse(values);

  if (!parsed.success) {
    const fieldErrors = z.flattenError(parsed.error).fieldErrors;
    return { fieldErrors };
  }

  const { fullName, email, password } = parsed.data;
  const origin = (await headers()).get('origin');

  const supabase = await createClient();

  const { error } = await supabase.auth.signUp({
    email,
    password,
    options: {
      data: {
        full_name: fullName,
      },
      emailRedirectTo: `${origin}/auth/callback`,
    },
  });

  if (error) {
    return { error: error.message };
  }

  return {
    message: 'Check your email to confirm your account.',
  };
};

export const resendConfirmation = async (email: string): Promise<AuthState> => {
  const parsed = z.email().safeParse(email);

  if (!parsed.success) {
    return { error: 'Please provide a valid email address.' };
  }

  const origin = (await headers()).get('origin');

  const supabase = await createClient();

  const { error } = await supabase.auth.resend({
    type: 'signup',
    email: parsed.data,
    options: {
      emailRedirectTo: `${origin}/auth/callback`,
    },
  });

  if (error) {
    return { error: error.message };
  }

  return { message: 'We sent you a new link.' };
};
