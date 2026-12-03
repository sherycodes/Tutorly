import { AuthHeader } from '@/components/auth/auth-header';
import { ResetPasswordForm } from '@/components/forms/reset-password';
import { Card, CardContent, CardHeader } from '@/components/ui/card';
import { KeyRound } from 'lucide-react';
import { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Reset password · Tutorly',
};

export default function ResetPasswordPage() {
  return (
    <Card className='w-full max-w-sm'>
      <CardHeader>
        <AuthHeader
          icon={<KeyRound className='size-6' />}
          title='Choose a new password'
          description='Make it at least 8 characters.'
        />
      </CardHeader>
      <CardContent>
        <ResetPasswordForm />
      </CardContent>
    </Card>
  );
}
