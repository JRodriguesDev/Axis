import BackgroundPaths from '@/components/kokonutui/background-paths';
import { Header } from '@/app/_components/header';
import { Footer } from '@/app/_components/footer';

const AuthLayout = ({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) => {
  return (
    <BackgroundPaths className="min-h-screen w-full bg-zinc-950 text-zinc-50">
      <div className="relative z-10 flex min-h-screen w-full flex-col">
        <Header />
        <main className="flex flex-1 items-center justify-center px-4 py-8">
          <div className="w-full max-w-md">{children}</div>
        </main>
        <Footer />
      </div>
    </BackgroundPaths>
  );
};

export default AuthLayout;
