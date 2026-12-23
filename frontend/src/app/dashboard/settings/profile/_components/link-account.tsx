'use client';

import { Link2, Unlink } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { authClient } from '@/lib/betterAuth/auth-client';

type profileLinkType = {
  email: string;
  linked: boolean;
};

export const LinkAccount = ({ profileLink }: { profileLink: profileLinkType }) => {
  const handleLoginGoogle = async () => {
    await authClient.linkSocial({
      provider: 'google',
      callbackURL: '/dashboard/settings/profile',
      errorCallbackURL: '/error',
    });
  };

  return (
    <div className="flex flex-col justify-between gap-3 rounded-xl border border-zinc-800/80 bg-zinc-950/60 p-4 sm:flex-row sm:items-center">
      <div className="flex items-center gap-3.5">
        <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-zinc-800 bg-zinc-900">
          <svg className="h-5 w-5" viewBox="0 0 24 24" aria-hidden="true">
            <path
              d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"
              fill="#4285F4"
            />
            <path
              d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
              fill="#34A853"
            />
            <path
              d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"
              fill="#FBBC05"
            />
            <path
              d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"
              fill="#EA4335"
            />
          </svg>
        </div>

        <div>
          <div className="flex items-center gap-2">
            <span className="text-sm font-medium text-zinc-100">Google</span>
            <Badge
              variant="outline"
              className={
                profileLink.linked
                  ? 'border-emerald-500/30 bg-emerald-500/10 px-2 py-0 text-[11px] text-emerald-400'
                  : 'border-zinc-700 bg-zinc-900 px-2 py-0 text-[11px] text-zinc-400'
              }
            >
              {profileLink.linked ? 'Conectado' : 'Não vinculado'}
            </Badge>
          </div>
          <p className="text-xs text-zinc-400">
            {profileLink.linked ? profileLink.email : 'Vincule sua conta Google para login rápido.'}
          </p>
        </div>
      </div>

      {profileLink.linked ? (
        <Button
          type="button"
          variant="outline"
          size="sm"
          className="gap-1.5 border-zinc-800 bg-zinc-900/80 text-zinc-300 hover:border-red-500/40 hover:bg-red-500/10 hover:text-red-300"
        >
          <Unlink className="h-3.5 w-3.5" />
          <span>Desvincular</span>
        </Button>
      ) : (
        <Button
          type="button"
          variant="outline"
          size="sm"
          onClick={handleLoginGoogle}
          className="gap-1.5 border-zinc-700 bg-zinc-900 text-zinc-100 hover:border-emerald-500/40 hover:bg-emerald-500/10 hover:text-emerald-300"
        >
          <Link2 className="h-3.5 w-3.5" />
          <span>Vincular Google</span>
        </Button>
      )}
    </div>
  );
};
