'use client';

import { AuthHeader } from '@/components/auth/auth-header';
import { CheckEmail } from '@/components/auth/check-email';
import { SignInForm } from '@/components/forms/sign-in';
import { Card, CardContent, CardHeader } from '@/components/ui/card';
import { Suspense, useState } from 'react';

export function SignInClient() {
  const [sentTo, setSentTo] = useState<string>();

  if (sentTo) {
    return (
      <CheckEmail
        email={sentTo}
        onUseDifferentEmail={() => setSentTo(undefined)}
      />
    );
  }

  return (
    <Card className='w-full max-w-sm'>
      <CardHeader>
        <AuthHeader
          title='Welcome back'
          description='Sign in to continue your lessons.'
        />
      </CardHeader>
      <CardContent>
        <Suspense fallback={<div className='h-56' />}>
          <SignInForm onResent={setSentTo} />
        </Suspense>
      </CardContent>
    </Card>
  );
}
