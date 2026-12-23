'use client';

import { useState, useActionState } from 'react';
import { setPasswordAction, changePasswordAction } from '../actions';
import { Lock, Eye, EyeOff, KeyRound } from 'lucide-react';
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
import { FadeIn } from '@/app/_components/motions';
import { PasswordFormType } from '../types';
import ParticleButton from '@/components/kokonutui/particle-button';

const initialState: PasswordFormType = {
  success: false,
};

export const UpdatePassword = ({ hasPassword }: { hasPassword: boolean }) => {
  const [showCurrentPassword, setShowCurrentPassword] = useState(false);
  const [showNewPassword, setShowNewPassword] = useState(false);
  const [showNewConfirmPassword, setShowNewConfirmPassword] = useState(false);
  const action = hasPassword ? changePasswordAction : setPasswordAction;
  const [state, formAction, pending] = useActionState(action, initialState);

  return (
    <FadeIn duration={0.4} delay={0.05}>
      <Card className="border-zinc-800/80 bg-zinc-900/75 text-zinc-50 shadow-xl backdrop-blur-xl">
        <CardHeader>
          <CardTitle className="text-lg font-semibold">
            {hasPassword ? 'Alterar Senha' : 'Criar Senha'}
          </CardTitle>
          <CardDescription className="text-zinc-400">
            {hasPassword
              ? 'Use uma senha forte com pelo menos 8 caracteres, misturando letras e números.'
              : 'Sua conta ainda não possui uma senha. Defina uma para entrar com e-mail e ativar o 2FA.'}
          </CardDescription>
        </CardHeader>

        <form action={formAction}>
          <CardContent className="space-y-4">
            {hasPassword && (
              <div className="space-y-2">
                <Label htmlFor="current-password" className="text-zinc-300">
                  Senha atual
                </Label>
                <div className="relative">
                  <Lock className="pointer-events-none absolute top-1/2 left-3 h-4 w-4 -translate-y-1/2 text-zinc-500" />
                  <Input
                    id="current-password"
                    name="currentPassword"
                    type={showCurrentPassword ? 'text' : 'password'}
                    disabled={pending}
                    placeholder="••••••••"
                    className="border-zinc-800 bg-zinc-950/70 pr-10 pl-9 text-zinc-100 placeholder:text-zinc-600 focus-visible:border-emerald-500/60 focus-visible:ring-emerald-500/20"
                  />
                  <button
                    type="button"
                    onClick={() => setShowCurrentPassword((prev) => !prev)}
                    className="absolute top-1/2 right-3 -translate-y-1/2 text-zinc-500 transition-colors hover:text-zinc-300"
                    aria-label="Alternar visibilidade da senha atual"
                  >
                    {showCurrentPassword ? (
                      <EyeOff className="h-4 w-4" />
                    ) : (
                      <Eye className="h-4 w-4" />
                    )}
                  </button>
                </div>
                {!state.success && state.fields?.currentPassword && (
                  <p className="text-xs text-red-400">{state.fields.currentPassword}</p>
                )}
              </div>
            )}

            <div className="grid gap-4 sm:grid-cols-2">
              <div className="space-y-2">
                <Label htmlFor="new-password" className="text-zinc-300">
                  Nova senha
                </Label>
                <div className="relative">
                  <KeyRound className="pointer-events-none absolute top-1/2 left-3 h-4 w-4 -translate-y-1/2 text-zinc-500" />
                  <Input
                    id="new-password"
                    name="newPassword"
                    type={showNewPassword ? 'text' : 'password'}
                    placeholder="••••••••"
                    disabled={pending}
                    className="border-zinc-800 bg-zinc-950/70 pr-10 pl-9 text-zinc-100 placeholder:text-zinc-600 focus-visible:border-emerald-500/60 focus-visible:ring-emerald-500/20"
                  />
                  <button
                    type="button"
                    onClick={() => setShowNewPassword((prev) => !prev)}
                    className="absolute top-1/2 right-3 -translate-y-1/2 text-zinc-500 transition-colors hover:text-zinc-300"
                    aria-label="Alternar visibilidade da nova senha"
                  >
                    {showNewPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                  </button>
                </div>
                {!state.success && state.fields?.newPassword && (
                  <p className="text-xs text-red-400">{state.fields.newPassword}</p>
                )}
              </div>

              <div className="space-y-2">
                <Label htmlFor="confirm-new-password" className="text-zinc-300">
                  Confirmar nova senha
                </Label>
                <div className="relative">
                  <KeyRound className="pointer-events-none absolute top-1/2 left-3 h-4 w-4 -translate-y-1/2 text-zinc-500" />
                  <Input
                    id="confirm-new-password"
                    name="confirmNewPassword"
                    type={showNewConfirmPassword ? 'text' : 'password'}
                    disabled={pending}
                    placeholder="••••••••"
                    className="border-zinc-800 bg-zinc-950/70 pr-10 pl-9 text-zinc-100 placeholder:text-zinc-600 focus-visible:border-emerald-500/60 focus-visible:ring-emerald-500/20"
                  />
                  <button
                    type="button"
                    onClick={() => setShowNewConfirmPassword((prev) => !prev)}
                    className="absolute top-1/2 right-3 -translate-y-1/2 text-zinc-500 transition-colors hover:text-zinc-300"
                    aria-label="Alternar visibilidade da confirmação de senha"
                  >
                    {showNewConfirmPassword ? (
                      <EyeOff className="h-4 w-4" />
                    ) : (
                      <Eye className="h-4 w-4" />
                    )}
                  </button>
                </div>
                {!state.success && state.fields?.confirmNewPassword && (
                  <p className="text-xs text-red-400">{state.fields.confirmNewPassword}</p>
                )}
              </div>
            </div>

            {!state.success && state.error && (
              <div
                role="alert"
                aria-live="polite"
                className="flex items-center gap-2 rounded-lg border border-red-500/30 bg-red-500/10 px-3 py-2.5 text-xs font-medium text-red-300"
              >
                <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-red-400" />
                <span>{state.error}</span>
              </div>
            )}
          </CardContent>

          <CardFooter className="mt-4 flex items-center justify-between border-t border-zinc-800/60 bg-zinc-950/30 py-4">
            <p className="text-xs text-zinc-500">
              {hasPassword
                ? 'Você pode encerrar outras sessões ao trocar a senha.'
                : 'Use pelo menos 8 caracteres, misturando letras e números.'}
            </p>
            <ParticleButton
              type="submit"
              disabled={pending}
              status={
                pending ? 'pending' : state.success ? 'success' : state.error ? 'error' : 'idle'
              }
              pendingLabel={hasPassword ? 'Atualizando senha' : 'Adicionando senha...'}
              successLabel={hasPassword ? 'Senha atualizada' : 'Senha Adicionada'}
              errorLabel="Tente novamente"
              className="bg-emerald-600 font-medium text-white hover:bg-emerald-500"
            >
              {hasPassword ? 'Atualizar senha' : 'Adicionar senha'}
            </ParticleButton>
          </CardFooter>
        </form>
      </Card>
    </FadeIn>
  );
};
