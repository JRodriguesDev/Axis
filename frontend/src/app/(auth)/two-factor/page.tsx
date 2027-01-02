'use client';

import Link from 'next/link';
import { ArrowLeft, KeyRound, MailCheck, RotateCw } from 'lucide-react';
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import GlitchText from '@/components/kokonutui/glitch-text';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { FadeIn } from '@/app/_components/motions';
import { useState } from 'react';
import { authClient } from '@/lib/betterAuth/auth-client';
import { toast } from '@/components/ui/toast';
import { useRouter } from 'next/navigation';
import SpecularButton from '@/components/SpecularButton';

type Status = 'idle' | 'pending' | 'success' | 'error';

const Page = () => {
  const router = useRouter();
  const [code, setCode] = useState('');
  const [status, setStatus] = useState<Status>('idle');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (status === 'pending') return;

    if (code.length !== 6) {
      setStatus('error');
      toast.add({
        type: 'error',
        description: 'Digite os 6 dígitos do código de verificação.',
      });
      return;
    }
    setStatus('pending');

    const { error } = await authClient.twoFactor.verifyOtp({
      code,
    });

    if (error) {
      setStatus('error');
      toast.add({
        type: 'error',
        description: 'Código inválido ou expirado.',
      });
      return;
    }

    setStatus('success');
    router.refresh()
    router.push('/');
  };

  return (
    <FadeIn duration={0.5}>
      <Card className="border-zinc-800/80 bg-zinc-900/75 text-zinc-50 shadow-2xl backdrop-blur-xl">
        <CardHeader className="space-y-1 text-center">
          <CardTitle className="text-2xl font-bold tracking-tight">
            <GlitchText trigger="idle" intensity="strong" text="Verificação em 2 Etapas" />
          </CardTitle>
          <CardDescription className="text-zinc-400">
            Digite o código de 6 dígitos enviado para o seu e-mail para concluir o login
          </CardDescription>
        </CardHeader>

        <CardContent>
          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="flex items-start gap-3 rounded-lg border border-emerald-500/20 bg-emerald-500/5 p-3 text-xs text-zinc-300">
              <MailCheck className="mt-0.5 h-4 w-4 shrink-0 text-emerald-400" />
              <p>
                Enviamos um código temporário para o seu e-mail. Caso não encontre, verifique a
                caixa de spam.
              </p>
            </div>

            <div className="space-y-2">
              <Label htmlFor="code" className="text-zinc-300">
                Código de verificação
              </Label>
              <div className="relative">
                <KeyRound className="pointer-events-none absolute top-1/2 left-3 h-4 w-4 -translate-y-1/2 text-zinc-500" />
                <Input
                  id="code"
                  name="code"
                  type="text"
                  inputMode="numeric"
                  autoComplete="one-time-code"
                  maxLength={6}
                  value={code}
                  disabled={status === 'pending'}
                  onChange={(e) => setCode(e.target.value.replace(/\D/g, ''))}
                  placeholder="000000"
                  className="border-zinc-800 bg-zinc-950/70 pr-9 pl-9 text-center font-mono text-lg tracking-[0.5em] text-zinc-100 placeholder:text-zinc-600 focus-visible:border-zinc-600 focus-visible:ring-zinc-500/20"
                />
              </div>
            </div>

            <div className="flex justify-center pt-2">
              <SpecularButton
                type="submit"
                disabled={status === 'pending'}
                size="md"
                radius={8}
                tint="#ffffff"
                tintOpacity={0.07}
                textColor="#f5f5f5"
                lineColor="#ffffff"
                baseColor="#525252"
                intensity={1.5}
                idleIntensity={0.6}
                shineSize={24}
                shineFade={80}
                thickness={1.5}
                glow={1}
                followMouse
                proximity={200}
              >
                {status === 'pending' ? 'Verificando...' : 'Verificar código'}
              </SpecularButton>
            </div>
          </form>
        </CardContent>

        <CardFooter className="justify-center border-t border-zinc-800/60 bg-zinc-950/30 py-4">
          <Link
            href="/login"
            className="flex items-center gap-1.5 text-sm text-zinc-400 transition-colors hover:text-zinc-100"
          >
            <ArrowLeft className="h-4 w-4" />
            <span>Voltar para o login</span>
          </Link>
        </CardFooter>
      </Card>
    </FadeIn>
  );
};

export default Page;
