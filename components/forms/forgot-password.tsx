'use client';

import { requestPasswordReset } from '@/app/(auth)/actions';
import { ForgotPasswordInput, forgotPasswordSchema } from '@/lib/validations';
import { zodResolver } from '@hookform/resolvers/zod';
import Link from 'next/link';
import { useState, useTransition } from 'react';
import { useForm } from 'react-hook-form';
import { FormField } from '../shared/form-field';
import { Button } from '../ui/button';

export function ForgotPasswordForm({
  onSuccess,
}: {
  onSuccess: (email: string) => void;
}) {
  const [isPending, startTransition] = useTransition();
  const [serverError, setServerError] = useState<string>();
  const form = useForm<ForgotPasswordInput>({
    resolver: zodResolver(forgotPasswordSchema),
    defaultValues: { email: '' },
    mode: 'onTouched',
  });

  function onSubmit(data: ForgotPasswordInput) {
    setServerError(undefined);
    startTransition(async () => {
      const result = await requestPasswordReset(data);
      if (result?.fieldErrors) {
        for (const [key, messages] of Object.entries(result.fieldErrors)) {
          form.setError(key as keyof ForgotPasswordInput, {
            message: messages[0],
          });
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
        name='email'
        label='Email'
        type='email'
        autoComplete='email'
      />

      {serverError && <p className='text-sm text-destructive'>{serverError}</p>}

      <Button type='submit' className='w-full' disabled={isPending}>
        {isPending ? 'Sending…' : 'Send reset link'}
      </Button>

      <p className='text-center text-sm text-muted-foreground'>
        Remembered it?{' '}
        <Link href='/sign-in' className='underline'>
          Sign in
        </Link>
      </p>
    </form>
  );
}
