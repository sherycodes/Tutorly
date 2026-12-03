'use client';

import { updatedPassword } from '@/app/(auth)/actions';
import { ResetPasswordInput, resetPasswordSchema } from '@/lib/validations';
import { zodResolver } from '@hookform/resolvers/zod';
import { useState, useTransition } from 'react';
import { useForm } from 'react-hook-form';
import { FormField } from '../shared/form-field';
import { Button } from '../ui/button';

export function ResetPasswordForm() {
  const [isPending, startTransition] = useTransition();
  const [serverError, setServerError] = useState<string>();
  const form = useForm<ResetPasswordInput>({
    resolver: zodResolver(resetPasswordSchema),
    defaultValues: { password: '', confirmPassword: '' },
    mode: 'onTouched',
  });

  function onSubmit(data: ResetPasswordInput) {
    setServerError(undefined);
    startTransition(async () => {
      const result = await updatedPassword(data);
      if (result?.fieldErrors) {
        for (const [key, messages] of Object.entries(result.fieldErrors)) {
          form.setError(key as keyof ResetPasswordInput, {
            message: messages[0],
          });
        }
        return;
      }

      if (result?.error) {
        setServerError(result.error);
        return;
      }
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
        name='password'
        label='Password'
        type='password'
        autoComplete='new-password'
      />

      <FormField
        control={form.control}
        name='confirmPassword'
        label='Confirm new password'
        type='password'
        autoComplete='new-password'
      />

      {serverError && <p className='text-sm text-destructive'>{serverError}</p>}

      <Button type='submit' className='w-full' disabled={isPending}>
        {isPending ? 'Saving…' : 'Update password'}
      </Button>
    </form>
  );
}
