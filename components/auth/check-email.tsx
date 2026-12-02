'use client';

import { resendConfirmation } from '@/app/(auth)/actions';
import { CheckEmailProps } from '@/lib/types';
import { useEffect, useState, useTransition } from 'react';
import { Card, CardContent, CardHeader } from '../ui/card';
import { AuthHeader } from './auth-header';
import { MailCheck } from 'lucide-react';
import { Button } from '../ui/button';

const COOLDOWN_SECONDS = 60;

export function CheckEmail({ email, onUseDifferentEmail }: CheckEmailProps) {
  const [isPending, startTransition] = useTransition();
  const [secondsLeft, setSecondsLeft] = useState<number>(COOLDOWN_SECONDS);
  const [status, setStatus] = useState<{
    type: 'error' | 'success';
    text: string;
  }>();

  useEffect(() => {
    if (secondsLeft <= 0) return;
    const timer = setTimeout(() => setSecondsLeft((s) => s - 1), 1000);
    return () => clearTimeout(timer);
  }, [secondsLeft]);

  const handleResend = async () => {
    setStatus(undefined);
    startTransition(async () => {
      const result = await resendConfirmation(email);
      if (result?.error) {
        setStatus({ type: 'error', text: result.error });
        return;
      }

      setStatus({ type: 'success', text: 'Confirmation email resent.' });
      setSecondsLeft(COOLDOWN_SECONDS);
    });
  };

  return (
    <Card className='w-full max-w-sm'>
      <CardHeader>
        <AuthHeader
          icon={<MailCheck className='size-6' />}
          title='Check your email'
          description={
            <>
              We sent a confirmation link to{' '}
              <span className='font-medium text-foreground'>{email}</span>.
              Click the link to activate your account.
            </>
          }
        />
      </CardHeader>
      <CardContent className='space-y-4'>
        <ul className='list-disc space-y-1 pl-5 text-sm text-muted-foreground'>
          <li>The link expires in 1 hour.</li>
          <li>Can&apos;t find it? Check your spam or promotions folder.</li>
        </ul>

        {status && (
          <p
            className={
              status.type === 'error'
                ? 'text-sm text-destructive'
                : 'text-sm text-primary'
            }
          >
            {status.text}
          </p>
        )}

        <Button
          variant='outline'
          className='w-full'
          onClick={handleResend}
          disabled={isPending || secondsLeft > 0}
        >
          {secondsLeft > 0
            ? `Resend email in ${secondsLeft}s`
            : isPending
              ? 'Sending…'
              : 'Resend email'}
        </Button>

        <Button
          variant='ghost'
          className='w-full'
          onClick={onUseDifferentEmail}
        >
          Use a different email
        </Button>
      </CardContent>
    </Card>
  );
}
