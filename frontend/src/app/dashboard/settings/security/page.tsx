import { FadeIn } from '@/app/_components/motions';
import { UpdatePassword } from './_components/upadate-password';
import { TwoFactor } from './_components/two-factor';
import { auth } from '@/lib/betterAuth/auth';
import { headers } from 'next/headers';
import { redirect } from 'next/navigation';
import GlitchText from '@/components/kokonutui/glitch-text';

const Page = async () => {
  const reqHeaders = await headers();
  const session = await auth.api.getSession({ headers: reqHeaders });

  if (!session) redirect('/login');

  const accounts = await auth.api.listUserAccounts({ headers: reqHeaders });
  const hasPassword = accounts.some((acc) => acc.providerId === 'credential');
  const twoFactorEnabled = session.user.twoFactorEnabled ?? false;

  return (
    <div className="mx-auto max-w-3xl space-y-6">
      {/* Cabeçalho da Página */}
      <FadeIn duration={0.35}>
        <div className="space-y-1">
          <GlitchText
            className="text-2xl font-bold tracking-tight text-zinc-50"
            trigger="idle"
            intensity="strong"
            text="Segurança e Acesso"
          />
          <p className="text-sm text-zinc-400">
            Atualize sua senha, proteja sua conta com verificação em duas etapas e gerencie sessões
            ativas.
          </p>
        </div>
      </FadeIn>

      {/* Card 1: Alterar Senha */}
      <UpdatePassword hasPassword={hasPassword} />

      {/* Card 2: Autenticação em Dois Fatores (2FA) */}
      <TwoFactor
        twoFactorParams={{ twoFactorEnabled: twoFactorEnabled, hasPassword: hasPassword }}
      />
    </div>
  );
};

export default Page;
