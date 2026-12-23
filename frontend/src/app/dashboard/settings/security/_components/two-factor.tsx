'use client';

import { useState, useActionState } from 'react';
import { ShieldCheck, CheckCircle2, Lock, Eye, EyeOff } from 'lucide-react';
import { Card, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from '@/components/ui/dialog';
import { FadeIn } from '@/app/_components/motions';
import { TwoFactorFormType } from '../types';
import { enableTwoFactorAction, disableTwoFactorAction } from '../actions';
import SpecularButton from '@/components/SpecularButton';
import { toast } from '@/components/ui/toast';
import { useRouter } from 'next/navigation';

type TwoFactorParams = {
  twoFactorEnabled: boolean;
  hasPassword: boolean;
};

const initialState: TwoFactorFormType = {
  success: false,
};

export const TwoFactor = ({ twoFactorParams }: { twoFactorParams: TwoFactorParams }) => {
  const { twoFactorEnabled, hasPassword } = twoFactorParams;
  const [open, setOpen] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const router = useRouter();

  const handleAction = async (
    _prevState: TwoFactorFormType,
    form: FormData
  ): Promise<TwoFactorFormType> => {
    const action = twoFactorEnabled ? disableTwoFactorAction : enableTwoFactorAction;
    const result = await action(_prevState, form);

    if (result.success) {
      toast.add({
        type: 'success',
        description: twoFactorEnabled
          ? 'Autenticação em dois fatores desativada!'
          : 'Autenticação em dois fatores ativada!',
      });
      setOpen(false);
      router.refresh();
      return initialState;
    }

    return result;
  };

  const [state, formAction, pending] = useActionState(handleAction, initialState);

  const handleOpenChange = (isOpen: boolean) => {
    setOpen(isOpen);
    if (!isOpen) setShowPassword(false);
  };

  return (
    <FadeIn duration={0.4} delay={0.1}>
      <Card className="border-zinc-800/80 bg-zinc-900/75 text-zinc-50 shadow-xl backdrop-blur-xl">
        <CardHeader>
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div className="flex items-center gap-2.5">
              <CardTitle className="text-lg font-semibold">
                Autenticação em Dois Fatores (2FA)
              </CardTitle>
              {twoFactorEnabled ? (
                <Badge
                  variant="outline"
                  className="gap-1 border-emerald-500/30 bg-emerald-500/10 px-2 py-0 text-[11px] font-medium text-emerald-400"
                >
                  <CheckCircle2 className="h-3 w-3" />
                  Ativado
                </Badge>
              ) : (
                <Badge
                  variant="outline"
                  className="border-zinc-700 bg-zinc-800/70 px-2 py-0 text-[11px] font-medium text-zinc-400"
                >
                  Desativado
                </Badge>
              )}
            </div>

            {!hasPassword ? (
              <Button
                type="button"
                size="sm"
                disabled
                className="gap-1.5 bg-zinc-800 font-medium text-zinc-400"
              >
                <Lock className="h-3.5 w-3.5" />
                <span>Crie uma senha primeiro</span>
              </Button>
            ) : (
              <Dialog open={open} onOpenChange={handleOpenChange}>
                <DialogTrigger
                  render={
                    twoFactorEnabled ? (
                      <Button
                        type="button"
                        variant="outline"
                        size="sm"
                        className="border-zinc-800 bg-zinc-950/70 text-zinc-300 hover:border-red-500/40 hover:bg-red-500/10 hover:text-red-300"
                      >
                        Desativar 2FA
                      </Button>
                    ) : (
                      <Button
                        type="button"
                        size="sm"
                        className="gap-1.5 bg-emerald-600 font-medium text-white hover:bg-emerald-500"
                      >
                        <ShieldCheck className="h-4 w-4" />
                        <span>Ativar 2FA</span>
                      </Button>
                    )
                  }
                />

                <DialogContent className="border-zinc-800 bg-zinc-900 text-zinc-50 sm:max-w-md">
                  <DialogHeader>
                    <DialogTitle>{twoFactorEnabled ? 'Desativar 2FA' : 'Ativar 2FA'}</DialogTitle>
                    <DialogDescription className="text-zinc-400">
                      {twoFactorEnabled
                        ? 'Confirme sua senha atual para desativar a autenticação em dois fatores.'
                        : 'Confirme sua senha atual para ativar a autenticação em dois fatores.'}
                    </DialogDescription>
                  </DialogHeader>

                  <form action={formAction} className="space-y-4">
                    <div className="space-y-2">
                      <Label htmlFor="two-factor-password" className="text-zinc-300">
                        Senha atual
                      </Label>
                      <div className="relative">
                        <Lock className="pointer-events-none absolute top-1/2 left-3 h-4 w-4 -translate-y-1/2 text-zinc-500" />
                        <Input
                          id="two-factor-password"
                          name="password"
                          disabled={pending}
                          type={showPassword ? 'text' : 'password'}
                          placeholder="••••••••"
                          className="border-zinc-800 bg-zinc-950/70 pr-10 pl-9 text-zinc-100 placeholder:text-zinc-600 focus-visible:border-emerald-500/60 focus-visible:ring-emerald-500/20"
                        />
                        <button
                          type="button"
                          onClick={() => setShowPassword((prev) => !prev)}
                          className="absolute top-1/2 right-3 -translate-y-1/2 text-zinc-500 transition-colors hover:text-zinc-300"
                          aria-label="Alternar visibilidade da senha"
                        >
                          {showPassword ? (
                            <EyeOff className="h-4 w-4" />
                          ) : (
                            <Eye className="h-4 w-4" />
                          )}
                        </button>
                      </div>
                      {!state.success && state.error && (
                        <p className="text-xs text-red-400">{state.error}</p>
                      )}
                    </div>

                    <DialogFooter className="gap-2 sm:gap-2">
                      <Button
                        type="button"
                        variant="outline"
                        className="border-zinc-800 bg-zinc-950/70 text-zinc-300 hover:bg-zinc-800 hover:text-zinc-100"
                      >
                        Cancelar
                      </Button>
                      <SpecularButton
                        type="submit"
                        disabled={pending}
                        size="sm"
                        radius={8}
                        tint={twoFactorEnabled ? '#ef4444' : '#10b981'}
                        tintOpacity={0.12}
                        textColor="#f5f5f5"
                        lineColor={twoFactorEnabled ? '#fca5a5' : '#6ee7b7'}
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
                          ? 'Processando...'
                          : twoFactorEnabled
                            ? 'Confirmar desativação'
                            : 'Confirmar ativação'}
                      </SpecularButton>
                    </DialogFooter>
                  </form>
                </DialogContent>
              </Dialog>
            )}
          </div>

          <CardDescription className="text-zinc-400">
            {hasPassword
              ? 'Adicione uma camada extra de proteção usando uma verificação por email.'
              : 'Defina uma senha acima para poder ativar a autenticação em dois fatores.'}
          </CardDescription>
        </CardHeader>
      </Card>
    </FadeIn>
  );
};
