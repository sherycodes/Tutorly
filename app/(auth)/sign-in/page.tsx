import { Metadata } from 'next';
import { SignInClient } from './sign-in-client';

export const metadata: Metadata = {
  title: 'Sign in · Tutorly',
};

export default function SignInPage() {
  return <SignInClient />;
}
