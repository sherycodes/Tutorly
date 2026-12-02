import { SignUpView } from '@/components/auth/sign-up-view';
import { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Sign up · Tutorly',
};

export default function SignUpPage() {
  return <SignUpView />;
}
