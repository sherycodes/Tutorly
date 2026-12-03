import { createClient } from '@/lib/supabase/server';
import { connection } from 'next/server';
import { Suspense } from 'react';

export default async function DashboardPage() {
  return (
    <main className='p-8'>
      <Suspense fallback={<WelcomeSkeleton />}>
        <Welcome />
      </Suspense>
    </main>
  );
}

async function Welcome() {
  await connection();
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  const { data: profile } = await supabase
    .from('profiles')
    .select('full_name')
    .eq('id', user?.id ?? '')
    .single();

  return (
    <>
      <h1 className='font-heading text-3xl font-semibold'>
        Welcome, {profile?.full_name ?? 'there'} 👋
      </h1>
      <p className='mt-2 text-muted-foreground'>Signed in as {user?.email}</p>
    </>
  );
}

function WelcomeSkeleton() {
  return (
    <div className='space-y-3'>
      <div className='h-9 w-64 animate-pulse rounded-md bg-muted' />
      <div className='h-5 w-48 animate-pulse rounded-md bg-muted' />
    </div>
  );
}
