'use client';

import { signUp } from '@/app/(auth)/actions';
import { type SignUpInput, signUpSchema } from '@/lib/validations';
import { zodResolver } from '@hookform/resolvers/zod';
import Link from 'next/link';
import { useState, useTransition } from 'react';
import { useForm } from 'react-hook-form';
import { FormField } from '../shared/form-field';
import { Button } from '../ui/button';

export function SignUpForm({
  onSuccess,
}: {
  onSuccess: (email: string) => void;
}) {
  const [isPending, startTransition] = useTransition();
  const [serverError, setServerError] = useState<string>();
  const form = useForm<SignUpInput>({
    resolver: zodResolver(signUpSchema),
    defaultValues: { email: '', password: '', fullName: '' },
    mode: 'onTouched',
  });

  function onSubmit(data: SignUpInput) {
    setServerError('');
    startTransition(async () => {
      const result = await signUp(data);
      if (result?.fieldErrors) {
        for (const [key, messages] of Object.entries(result.fieldErrors)) {
          form.setError(key as keyof SignUpInput, { message: messages[0] });
        }
        return;
      }

      if (result?.error) {
        setServerError(result.error);
        return;
      }

      onSuccess(data.email);
    });
  }

  return (
    <form
      onSubmit={form.handleSubmit(onSubmit)}
      noValidate
      className='space-y-4'
    >
      <FormField
        control={form.control}
        name='fullName'
        label='Full Name'
        autoComplete='name'
      />
      <FormField
        control={form.control}
        name='email'
        label='Email'
        type='email'
        autoComplete='email'
      />
      <FormField
        control={form.control}
        name='password'
        label='Password'
        type='password'
        autoComplete='new-password'
      />

      {serverError && <p className='text-sm text-destructive'>{serverError}</p>}

      <Button type='submit' className='w-full' disabled={isPending}>
        {isPending ? 'Creating account…' : 'Create account'}
      </Button>

      <p className='text-center text-sm text-muted-foreground'>
        Already have an account?{' '}
        <Link href='/sign-in' className='underline'>
          Sign in
        </Link>
      </p>
    </form>
  );
}
