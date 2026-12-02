import { createClient } from '@/lib/supabase/server';

export default async function DashboardPage() {
  const supabase = await createClient();

  const {
    data: { user },
  } = await supabase.auth.getUser();

  const { data: profile } = await supabase
    .from('profiles')
    .select('full_name')
    .eq('id', user?.id)
    .single();

  return (
    <main className='p-8'>
      <h1 className='font-heading text-3xl font-semibold'>
        Welcome, {profile?.full_name ?? 'there'} 👋
      </h1>
      <p className='mt-2 text-muted-foreground'>Signed in as {user?.email}</p>
    </main>
  );
}
