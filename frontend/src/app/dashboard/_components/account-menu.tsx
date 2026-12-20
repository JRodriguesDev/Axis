'use client';

import { User, ShieldCheck, Sparkles } from 'lucide-react';
import ProfileDropdown from '@/components/kokonutui/profile-dropdown';
import { authClient } from '@/lib/betterAuth/auth-client';
import { useRouter } from 'next/navigation';

export const ProfileAccount = () => {
  const { data: sessionData, isPending } = authClient.useSession();
  const router = useRouter();

  const handleSignOut = async () => {
    await authClient.signOut({ disableRedirect: true });
    router.push('/login');
    router.refresh();
  };

  if (isPending) {
    return (
      <div
        aria-label="Carregando perfil"
        className="h-9 w-9 animate-pulse rounded-full border border-zinc-800 bg-zinc-800/80"
      />
    );
  }

  if (!sessionData) return null;

  const { user } = sessionData;

  return (
    <ProfileDropdown
      accounts={[
        {
          id: user.id,
          name: user.name,
          email: user.email,
          image: user.image,
        },
      ]}
      defaultTheme="dark"
      items={[
        {
          label: 'Perfil',
          icon: <User className="h-4 w-4" />,
          href: '/dashboard/settings/profile',
        },
        {
          label: 'Personalizar Axis IA',
          icon: <Sparkles className="h-4 w-4" />,
          href: '#',
        },
        {
          label: 'Segurança',
          icon: <ShieldCheck className="h-4 w-4" />,
          href: '/dashboard/settings/security',
        },
      ]}
      onSignOut={handleSignOut}
      holdDuration={1000}
    />
  );
};
