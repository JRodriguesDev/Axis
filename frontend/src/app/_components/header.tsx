import Link from 'next/link';
import { Sparkles } from 'lucide-react';

export const Header = () => {
  return (
    <header className="w-full border-b border-zinc-800/60 bg-zinc-950/70 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-6">
        <Link href="/" className="flex items-center gap-2 text-lg font-semibold text-zinc-50">
          <Sparkles className="h-5 w-5 text-emerald-400" />
          <span>Axis</span>
        </Link>

        <nav className="flex items-center gap-4 text-sm">
          <Link href="/login" className="text-zinc-300 hover:text-white">
            Entrar
          </Link>
          <Link
            href="/register"
            className="rounded-md bg-emerald-500 px-3 py-1.5 font-medium text-zinc-950 hover:bg-emerald-400"
          >
            Criar conta
          </Link>
        </nav>
      </div>
    </header>
  );
};
