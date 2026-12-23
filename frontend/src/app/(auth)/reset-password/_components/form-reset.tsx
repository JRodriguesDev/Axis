'use client';

import { Lock, Eye, EyeOff } from 'lucide-react';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import ParticleButton from '@/components/kokonutui/particle-button';
import { useActionState, useState } from 'react';
import { FormResetPasswordType } from '../../types';
import { resetPasswordAction } from '../actionts';

const initialState: FormResetPasswordType = {
  success: false,
};

export const FormResetPassword = ({ token }: { token: string }) => {
  const [state, formAction, pending] = useActionState(resetPasswordAction, initialState);
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfimrPassword] = useState(false);

  return (
    <form action={formAction} className="space-y-4">
      {/* Token vindo do link do e-mail (?token=...) */}
      <input type="hidden" name="token" value={token} />

      <div className="space-y-2">
        <Label htmlFor="password" className="text-zinc-300">
          Nova senha
        </Label>
        <div className="relative">
          <Lock className="pointer-events-none absolute top-1/2 left-3 h-4 w-4 -translate-y-1/2 text-zinc-500" />
          <Input
            id="password"
            name="password"
            type={showPassword ? 'text' : 'password'}
            disabled={pending}
            placeholder="••••••••"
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
          Confirmar nova senha
        </Label>
        <div className="relative">
          <Lock className="pointer-events-none absolute top-1/2 left-3 h-4 w-4 -translate-y-1/2 text-zinc-500" />
          <Input
            id="confirmPassword"
            name="confirmPassword"
            type={showConfirmPassword ? 'text' : 'password'}
            disabled={pending}
            placeholder="••••••••"
            className="border-zinc-800 bg-zinc-950/70 pl-9 text-zinc-100 placeholder:text-zinc-600 focus-visible:border-zinc-600 focus-visible:ring-zinc-500/20"
          />
          <button
            type="button"
            onClick={() => setShowConfimrPassword((prev) => !prev)}
            className="absolute top-1/2 right-3 -translate-y-1/2 text-zinc-500 transition-colors hover:text-zinc-300"
            aria-label="Alternar visibilidade da senha atual"
          >
            {showConfirmPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
          </button>
        </div>
        {!state.success && state.fields?.confirmPassword && (
          <p className="text-xs text-red-400">{state.fields.confirmPassword}</p>
        )}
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

      <div className="flex justify-center pt-2">
        <ParticleButton
          type="submit"
          disabled={pending}
          status={
            pending
              ? 'pending'
              : state.success
                ? 'success'
                : state.error || state.fields
                  ? 'error'
                  : 'idle'
          }
          pendingLabel="Redefinindo..."
          successLabel="Senha redefinida!"
          errorLabel="Tente novamente"
          className="h-10 min-w-48 justify-center bg-emerald-600 font-medium text-white hover:bg-emerald-500"
        >
          Salvar nova senha
        </ParticleButton>
      </div>
    </form>
  );
};
