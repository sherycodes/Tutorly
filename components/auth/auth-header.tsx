import { AuthHeaderProps } from '@/lib/types';
import { Logo } from '../shared/logo';

export function AuthHeader({ title, description, icon }: AuthHeaderProps) {
  return (
    <div className='flex flex-col items-center gap-4 text-center'>
      <Logo />
      {icon && (
        <span className='flex size-12 items-center justify-center rounded-full bg-primary/10 text-primary'>
          {icon}
        </span>
      )}
      <div className='space-y-1'>
        <h1 className='font-heading text-2xl font-semibold tracking-tight'>
          {title}
        </h1>
        {description && (
          <p className='text-sm text-muted-foreground'>{description}</p>
        )}
      </div>
    </div>
  );
}
