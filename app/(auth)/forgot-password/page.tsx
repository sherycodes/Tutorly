import { Metadata } from 'next';
import { ForgotPasswordClient } from './forgot-password-client';

export const metadata: Metadata = {
  title: 'Forgot Password · Tutorly',
};

export default function ForgotPasswordPage() {
  return <ForgotPasswordClient />;
}
