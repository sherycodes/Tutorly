import { signOut } from '@/app/(auth)/actions';
import { createClient } from '@/lib/supabase/server';
import { connection } from 'next/server';
import { Button } from '../ui/button';

export async function UserNav() {
  await connection();

  const supabase = await createClient();

  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) {
    return null;
  }

  const name = user.user_metadata.full_name || user.email;

  return (
    <div className='flex items-center gap-3'>
      <span className='hidden text-sm text-muted-foreground sm:inline'>
        {name}
      </span>
      <form action={signOut}>
        <Button type='submit' variant='outline' size='sm'>
          Sign Out
        </Button>
      </form>
    </div>
  );
}
