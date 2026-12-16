'use client';

import { useRouter } from 'next/navigation';
import { User, ShieldCheck, Sparkles } from 'lucide-react';
import ProfileDropdown from '@/components/kokonutui/profile-dropdown';
import { authClient } from '@/lib/betterAuth/auth-client';

export const ProfileAccount = () => {
  return (
    <ProfileDropdown
      accounts={[
        {
          id: 'id',
          name: 'name',
          email: 'email',
        },
      ]}
      status="online"
      defaultTheme="dark"
      items={[
        {
          label: 'Perfil',
          icon: <User className="h-4 w-4" />,
          href: '#',
        },
        {
          label: 'Personalizar Axis IA',
          icon: <Sparkles className="h-4 w-4" />,
          href: '#',
        },
        {
          label: 'Segurança',
          icon: <ShieldCheck className="h-4 w-4" />,
          href: '#',
        },
      ]}
      onSignOut={() => console.log('sign out')}
      holdDuration={1000}
    />
  );
};
