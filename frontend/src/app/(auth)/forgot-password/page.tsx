'use client';

import Link from 'next/link';
import { Mail, ArrowLeft } from 'lucide-react';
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
import ParticleButton from '@/components/kokonutui/particle-button';
import { FadeIn } from '@/app/_components/motions';
import { useState } from 'react';
import { authClient } from '@/lib/betterAuth/auth-client';
import { toast } from '@/components/ui/toast';

type Status = 'idle' | 'pending' | 'success' | 'error';

const Page = () => {
  const [email, setEmail] = useState('');
  const [status, setStatus] = useState<Status>('idle');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!email.trim()) {
      toast.add({ type: 'error', description: 'Digite seu e-mail.' });
      setStatus('error');
      return;
    }

    setStatus('pending');

    const { data, error } = await authClient.requestPasswordReset({
      email: email,
      redirectTo: '/reset-password',
    });

    if (error) {
      setStatus('error');
      console.log(error);
      toast.add({ type: 'error', description: 'Não foi possível enviar o link. Tente novamente.' });
      return;
    }

    setStatus('success');
  };

  return (
    <FadeIn duration={0.5}>
      <Card className="border-zinc-800/80 bg-zinc-900/75 text-zinc-50 shadow-2xl backdrop-blur-xl">
        <CardHeader className="space-y-1 text-center">
          <CardTitle className="text-2xl font-bold tracking-tight">
            <GlitchText trigger="idle" intensity="strong" text="Esqueceu sua senha?" />
          </CardTitle>
          <CardDescription className="text-zinc-400">
            Informe seu e-mail e enviaremos um link para você criar uma nova senha
          </CardDescription>
        </CardHeader>

        <CardContent>
          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="email" className="text-zinc-300">
                E-mail
              </Label>
              <div className="relative">
                <Mail className="pointer-events-none absolute top-1/2 left-3 h-4 w-4 -translate-y-1/2 text-zinc-500" />
                <Input
                  id="email"
                  name="email"
                  type="email"
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="voce@exemplo.com"
                  className="border-zinc-800 bg-zinc-950/70 pl-9 text-zinc-100 placeholder:text-zinc-600 focus-visible:border-zinc-600 focus-visible:ring-zinc-500/20"
                />
              </div>
            </div>

            <div className="flex justify-center pt-2">
              <ParticleButton
                type="submit"
                disabled={status === 'pending'}
                status={status}
                pendingLabel="Enviando..."
                successLabel="Link enviado!"
                errorLabel="Tente novamente"
                className="h-10 min-w-48 justify-center bg-zinc-100 font-semibold text-zinc-950 hover:bg-white"
              >
                Enviar link
              </ParticleButton>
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
