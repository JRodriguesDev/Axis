import Link from 'next/link';
import { Sparkles } from 'lucide-react';
import { NavBar } from './dashboard-nav';
import { ProfileAccount } from './account-menu';

export function DashboardHeader() {
  return (
    <header className="sticky top-0 z-50 w-full border-b border-zinc-800/60 bg-zinc-950/75 backdrop-blur-xl">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-4 px-4 sm:px-6">
        {/* Esquerda: Marca Axis */}
        <Link
          href="/dashboard"
          className="flex shrink-0 items-center gap-2 text-lg font-semibold text-zinc-50 transition-opacity hover:opacity-85"
        >
          <Sparkles className="h-5 w-5 text-emerald-500" />
          <span className="tracking-tight">Axis</span>
        </Link>

        {/* Centro: Seu componente NavBar isolado */}
        <div className="hidden md:flex md:flex-1 md:items-center md:justify-center">
          <NavBar />
        </div>

        {/* Direita: Slot reservado para o componente de Perfil */}
        <div className="flex shrink-0 items-center gap-3">
          {/* <UserProfileMenu /> entra aqui */}
          <ProfileAccount />
        </div>
      </div>

      {/* Barra mobile abaixo no celular */}
      <div className="flex justify-center overflow-x-auto border-t border-zinc-800/50 py-2 md:hidden">
        <NavBar />
      </div>
    </header>
  );
}
