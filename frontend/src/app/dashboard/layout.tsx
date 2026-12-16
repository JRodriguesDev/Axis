import { DashboardHeader } from './_components/header';

const DashBoardLayout = ({ children }: { children: React.ReactNode }) => {
  return (
    <div className="min-h-screen bg-zinc-950 text-zinc-50">
      <DashboardHeader />

      <main className="mx-auto w-full px-4 pt-24 pb-10 sm:px-6">{children}</main>
    </div>
  );
};

export default DashBoardLayout;
