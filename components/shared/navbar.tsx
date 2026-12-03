import { NAV_LINKS } from '@/lib/constants';
import Link from 'next/link';
import { Suspense } from 'react';
import { Logo } from './logo';
import { UserNav } from './user-nav';

export function Navbar() {
  return (
    <header className='border-b bg-background'>
      <div className='mx-auto flex h-16 max-w-6xl items-center gap-8 px-4 sm:px-8'>
        <Logo />
        <nav className='hidden items-center gap-6 text-sm sm:flex'>
          {NAV_LINKS.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className='text-muted-foreground transition-colors hover:text-foreground'
            >
              {link.label}
            </Link>
          ))}
        </nav>
        <div className='ml-auto'>
          <Suspense
            fallback={
              <div className='h-8 w-40 animate-pulse rounded-md bg-muted' />
            }
          >
            <UserNav />
          </Suspense>
        </div>
      </div>
    </header>
  );
}
