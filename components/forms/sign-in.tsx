'use client';

import { resendConfirmation, signIn } from '@/app/(auth)/actions';
import { SignInInput, signInSchema } from '@/lib/validations';
import { zodResolver } from '@hookform/resolvers/zod';
import Link from 'next/link';
import { useState, useTransition } from 'react';
import { useForm } from 'react-hook-form';
import { FormField } from '../shared/form-field';
import { Button } from '../ui/button';
import { useSearchParams } from 'next/navigation';

export function SignInForm({
  onResent,
}: {
  onResent: (email: string) => void;
}) {
  const searchParams = useSearchParams();
  const next = searchParams.get('next');
  const [isPending, startTransition] = useTransition();
  const [serverError, setServerError] = useState<string>();
  const [unconfirmedEmail, setUnconfirmedEmail] = useState<string>();
  const form = useForm<SignInInput>({
    resolver: zodResolver(signInSchema),
    defaultValues: { email: '', password: '' },
    mode: 'onTouched',
  });

  function onSubmit(data: SignInInput) {
    setServerError(undefined);
    setUnconfirmedEmail(undefined);
    startTransition(async () => {
      const result = await signIn(data, next);
      if (result?.fieldErrors) {
        for (const [key, messages] of Object.entries(result.fieldErrors)) {
          form.setError(key as keyof SignInInput, { message: messages[0] });
        }
        return;
      }

      if (result?.code === 'email_not_confirmed') {
        setUnconfirmedEmail(data.email);
        return;
      }

      if (result?.error) {
        setServerError(result.error);
        return;
      }
    });
  }

  function handleResend() {
    if (!unconfirmedEmail) return;
    startTransition(async () => {
      const result = await resendConfirmation(unconfirmedEmail);
      if (result?.error) {
        setServerError(result.error);
        return;
      }
      onResent(unconfirmedEmail);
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
      <FormField
        control={form.control}
        name='password'
        label='Password'
        type='password'
        autoComplete='new-password'
      />

      <div className='flex justify-end'>
        <Link
          href='/forgot-password'
          className='text-sm text-muted-foreground underline-offset-4 hover:underline'
        >
          Forgot password?
        </Link>
      </div>

      {unconfirmedEmail && (
        <div className='space-y-3 rounded-lg border bg-muted/50 p-3 text-sm'>
          <p>
            Your email isn&apos;t confirmed yet. Click the link we sent you, or
            get a new one.
          </p>
          <Button
            type='button'
            variant='outline'
            size='sm'
            className='w-full'
            onClick={handleResend}
            disabled={isPending}
          >
            Send a new confirmation link
          </Button>
        </div>
      )}

      {serverError && <p className='text-sm text-destructive'>{serverError}</p>}

      <Button type='submit' className='w-full' disabled={isPending}>
        {isPending ? 'Signing in…' : 'Sign in'}
      </Button>

      <p className='text-center text-sm text-muted-foreground'>
        Don&apos;t have an account?{' '}
        <Link href='/sign-up' className='underline'>
          Sign up
        </Link>
      </p>
    </form>
  );
}
