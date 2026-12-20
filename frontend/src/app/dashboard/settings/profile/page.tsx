import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { FadeIn } from '@/app/_components/motions';
import { Profile } from './_components/profile';
import { headers } from 'next/headers';
import { auth } from '@/lib/betterAuth/auth';
import { redirect } from 'next/navigation';
import { LinkAccount } from './_components/link-account';
import GlitchText from '@/components/kokonutui/glitch-text';

const Page = async () => {
  const reqHeaders = await headers();
  const session = await auth.api.getSession({ headers: reqHeaders });

  if (!session) redirect('/login');

  const accounts = await auth.api.listUserAccounts({ headers: reqHeaders });

  const { updatedAt, createdAt, emailVerified, id, ...profile } = session.user;
  const isGoogleConnected = accounts.some((acc) => acc.providerId === 'google');

  return (
    <div className="mx-auto max-w-3xl space-y-6">
      {/* Cabeçalho da Página */}
      <FadeIn duration={0.35}>
        <div className="space-y-1">
          <GlitchText
            className="text-2xl font-bold tracking-tight text-zSA Dinc-50"
            trigger="idle"
            intensity="strong"
            text="Perfil da Conta"
          />
          <p className="text-sm text-zinc-400">
            Gerencie suas informações pessoais e métodos de acesso vinculados.
          </p>
        </div>
      </FadeIn>

      {/* Card 1: Dados Pessoais (Avatar, Nome e E-mail) */}
      <Profile profile={profile} />

      {/* Card 2: Contas Vinculadas (OAuth / Social) */}
      <FadeIn duration={0.4} delay={0.1}>
        <Card className="border-zinc-800/80 bg-zinc-900/75 text-zinc-50 shadow-xl backdrop-blur-xl">
          <CardHeader>
            <CardTitle className="text-lg font-semibold">Contas Vinculadas</CardTitle>
            <CardDescription className="text-zinc-400">
              Conecte provedores externos para entrar mais rápido na sua conta Axis.
            </CardDescription>
          </CardHeader>

          <CardContent className="space-y-3">
            {/* Provedor: Google */}
            <LinkAccount profileLink={{ email: profile.email, linked: isGoogleConnected }} />
          </CardContent>
        </Card>
      </FadeIn>
    </div>
  );
};

export default Page;
