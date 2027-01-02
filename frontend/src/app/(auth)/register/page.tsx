'use client';

import Link from 'next/link';
import { User, Mail, Lock, Eye, EyeOff } from 'lucide-react';
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Button } from '@/components/ui/button';
import SpecularButton from '@/components/SpecularButton';
import { FadeIn } from '@/app/_components/motions';
import { FormRegisterType } from '../types';
import { useActionState, useEffect, useState } from 'react';
import Form from 'next/form';
import { registerFormAction } from '../actions';
import { toast } from '@/components/ui/toast';
import GlitchText from '@/components/kokonutui/glitch-text';
import { authClient } from '@/lib/betterAuth/auth-client';

const initialState: FormRegisterType = {
  success: false,
};

const Page = () => {
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfimrPassword] = useState(false);

  const signIn = async () => {
    await authClient.signIn.social({
      provider: 'google',
      errorCallbackURL: '/error',
    });
  };

  const handleAction = async (_prevState: FormRegisterType, form: FormData): Promise<FormRegisterType> => {
    const result = await registerFormAction(_prevState, form)
    if (!result.success && result.error) toast.add({ type: 'error', description: result.error });

    return result
  }

  const [state, formAction, pending] = useActionState(handleAction, initialState);

  return (
    <FadeIn duration={0.5}>
      <Card className="border-zinc-800/80 bg-zinc-900/75 text-zinc-50 shadow-2xl backdrop-blur-xl">
        <CardHeader className="space-y-1 text-center">
          <CardTitle>
            <GlitchText
              className="text-2xl font-bold tracking-tight"
              trigger="idle"
              intensity="strong"
              text="Criar sua conta"
            />
          </CardTitle>
          <CardDescription className="text-zinc-400">
            Comece a organizar suas finanças com inteligência no Axis
          </CardDescription>
        </CardHeader>

        <CardContent className="space-y-4">
          {/* Botão Google OAuth */}
          <Button
            type="button"
            onClick={signIn}
            className="h-10 w-full border border-zinc-800 bg-zinc-950/80 text-zinc-100 hover:border-zinc-700 hover:bg-zinc-900 cursor-pointer"
          >
            <span className="flex items-center justify-center gap-2.5 text-sm font-medium">
              <svg className="h-4 w-4" viewBox="0 0 24 24" aria-hidden="true">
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
              <span>Cadastrar com Google</span>
            </span>
          </Button>

          {/* Divisor */}
          <div className="relative flex items-center py-1">
            <div className="grow border-t border-zinc-800" />
            <span className="mx-3 shrink text-xs uppercase tracking-wider text-zinc-500">
              ou cadastre-se com e-mail
            </span>
            <div className="grow border-t border-zinc-800" />
          </div>

          {/* Formulário de Cadastro */}
          <Form action={formAction} id="formRegister" className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="name" className="text-zinc-300">
                Nome completo
              </Label>
              <div className="relative">
                <User className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-zinc-500" />
                <Input
                  id="name"
                  name="name"
                  type="text"
                  placeholder="Seu nome"
                  disabled={pending}
                  className="border-zinc-800 bg-zinc-950/70 pl-9 text-zinc-100 placeholder:text-zinc-600 focus-visible:border-zinc-600 focus-visible:ring-zinc-500/20"
                />
              </div>
              {!state.success && state.fields?.name && (
                <p className="text-xs text-red-400">{state.fields.name}</p>
              )}
            </div>

            <div className="space-y-2">
              <Label htmlFor="email" className="text-zinc-300">
                E-mail
              </Label>
              <div className="relative">
                <Mail className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-zinc-500" />
                <Input
                  id="email"
                  name="email"
                  type="email"
                  placeholder="voce@exemplo.com"
                  disabled={pending}
                  defaultValue={state.oldEmail}
                  className="border-zinc-800 bg-zinc-950/70 pl-9 text-zinc-100 placeholder:text-zinc-600 focus-visible:border-zinc-600 focus-visible:ring-zinc-500/20"
                />
              </div>
              {!state.success && state.fields?.email && (
                <p className="text-xs text-red-400">{state.fields.email}</p>
              )}
            </div>

            <div className="space-y-2">
              <Label htmlFor="password" className="text-zinc-300">
                Senha
              </Label>
              <div className="relative">
                <Lock className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-zinc-500" />
                <Input
                  id="password"
                  name="password"
                  type={showPassword ? 'text' : 'password'}
                  placeholder="••••••••"
                  disabled={pending}
                  className="border-zinc-800 bg-zinc-950/70 pl-9 text-zinc-100 placeholder:text-zinc-600 focus-visible:border-zinc-600 focus-visible:ring-zinc-500/20"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword((prev) => !prev)}
                  className="absolute top-1/2 right-3 -translate-y-1/2 text-zinc-500 transition-colors hover:text-zinc-300"
                  aria-label="Alternar visibilidade da senha atual"
                >
                  {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                </button>
              </div>
              {!state.success && state.fields?.password && (
                <p className="text-xs text-red-400">{state.fields.password}</p>
              )}
            </div>

            <div className="space-y-2">
              <Label htmlFor="confirmPassword" className="text-zinc-300">
                Confirmar senha
              </Label>
              <div className="relative">
                <Lock className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-zinc-500" />
                <Input
                  id="confirmPassword"
                  name="confirmPassword"
                  type={showConfirmPassword ? 'text' : 'password'}
                  placeholder="••••••••"
                  disabled={pending}
                  className="border-zinc-800 bg-zinc-950/70 pl-9 text-zinc-100 placeholder:text-zinc-600 focus-visible:border-zinc-600 focus-visible:ring-zinc-500/20"
                />
                <button
                  type="button"
                  onClick={() => setShowConfimrPassword((prev) => !prev)}
                  className="absolute top-1/2 right-3 -translate-y-1/2 text-zinc-500 transition-colors hover:text-zinc-300"
                  aria-label="Alternar visibilidade da senha atual"
                >
                  {showConfirmPassword ? (
                    <EyeOff className="h-4 w-4" />
                  ) : (
                    <Eye className="h-4 w-4" />
                  )}
                </button>
              </div>
              {!state.success && state.fields?.confirmPassword && (
                <p className="text-xs text-red-400">{state.fields?.confirmPassword}</p>
              )}
            </div>

            {/* Botão Submit do Kokonut UI */}
            <div className="flex justify-center pt-2">
              <SpecularButton
                type="submit"
                form="formRegister"
                disabled={pending}
                size="md"
                radius={8}
                tint={state.success ? '#10b981' : state.error ? '#ef4444' : '#ffffff'}
                tintOpacity={state.success || state.error ? 0.12 : 0.07}
                textColor="#f5f5f5"
                lineColor={state.success ? '#6ee7b7' : state.error ? '#fca5a5' : '#ffffff'}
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
                {pending
                  ? 'Criando conta...'
                  : state.success
                    ? 'Conta criada!'
                    : state.error
                      ? 'Tente novamente'
                      : 'Criar conta'}
              </SpecularButton>
            </div>
          </Form>
        </CardContent>

        <CardFooter className="justify-center border-t border-zinc-800/60 bg-zinc-950/30 py-4">
          <p className="text-sm text-zinc-400">
            Já tem uma conta?{' '}
            <Link
              href="/login"
              className="font-medium text-zinc-100 underline decoration-zinc-600 underline-offset-4 transition-colors hover:text-white hover:decoration-zinc-300"
            >
              Entrar
            </Link>
          </p>
        </CardFooter>
      </Card>
    </FadeIn>
  );
};

export default Page;
