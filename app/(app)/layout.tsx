import { Navbar } from '@/components/shared/navbar';

function AppLayout({ children }: LayoutProps<'/'>) {
  return (
    <>
      <Navbar />
      <main className='mx-auto w-full max-w-6xl flex-1 p-4 sm:p-8'>
        {children}
      </main>
    </>
  );
}

export default AppLayout;
