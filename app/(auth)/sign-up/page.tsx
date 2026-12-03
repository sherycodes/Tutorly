import { Metadata } from 'next';
import { SignUpClient } from './sign-up-client';

export const metadata: Metadata = {
  title: 'Sign up · Tutorly',
};

export default function SignUpPage() {
  return <SignUpClient />;
}
