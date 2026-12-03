export { cn } from 'cn';

export const getSafeRedirect = (
  next?: string | null,
  fallback = '/dashboard',
) => {
  if (
    !next ||
    !next.startsWith('/') ||
    next.startsWith('//') ||
    next.startsWith('/\\')
  ) {
    return fallback;
  }
  return next;
};
