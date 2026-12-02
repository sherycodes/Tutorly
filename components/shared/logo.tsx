import { LogoProps } from '@/lib/types';
import { cn } from '@/lib/utils';
import { AudioLines } from 'lucide-react';
import Link from 'next/link';

export function Logo({ showText = true, className }: LogoProps) {
  return (
    <Link href='/' className={cn('inline-flex items-center gap-2', className)}>
      <span className='flex size-9 items-center justify-center rounded-xl bg-primary text-primary-foreground'>
        <AudioLines className='size-5' />
      </span>
      {showText && (
        <span className='font-heading text-xl font-semibold tracking-tight'>
          Tutorly
        </span>
      )}
    </Link>
  );
}
