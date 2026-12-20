'use client';

import { User, Mail } from 'lucide-react';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
  CardFooter,
} from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Button } from '@/components/ui/button';
import { FadeIn } from '@/app/_components/motions';
import Image from 'next/image';
import { useActionState } from 'react';
import { UserNameFormType } from '../types';
import { changeUserNameAction } from '../actions';
import ParticleButton from '@/components/kokonutui/particle-button';

type ProfileType = {
  name: string;
  email: string;
  image?: string | null;
};

const initialState: UserNameFormType = {
  success: false,
};

export const Profile = ({ profile }: { profile: ProfileType }) => {
  const [state, formAction, pending] = useActionState(changeUserNameAction, initialState);

  const initials = profile.name
    .trim()
    .split(/\s+/)
    .map((part) => part[0])
    .slice(0, 2)
    .join('')
    .toUpperCase();

  return (
    <FadeIn duration={0.4} delay={0.05}>
      <Card className="border-zinc-800/80 bg-zinc-900/75 text-zinc-50 shadow-xl backdrop-blur-xl">
        <CardHeader>
          <CardTitle className="text-lg font-semibold">Informações Pessoais</CardTitle>
          <CardDescription className="text-zinc-400">
            Esses dados identificam você dentro do Axis e nas interações com a IA.
          </CardDescription>
        </CardHeader>

        <CardContent className="space-y-6">
          {/* Bloco do Avatar + Identidade visual da conta */}
          <div className="flex items-center gap-4 rounded-xl border border-zinc-800/70 bg-zinc-950/40 p-4">
            <div className="relative flex h-16 w-16 shrink-0 items-center justify-center overflow-hidden rounded-full border border-emerald-500/30 bg-emerald-500/10 text-lg font-bold text-emerald-400">
              {profile.image ? (
                <Image
                  src={profile.image}
                  alt={profile.name}
                  fill
                  sizes="64px"
                  className="object-cover"
                />
              ) : (
                <span>{initials}</span>
              )}
            </div>

            <div className="min-w-0 flex-1 space-y-1">
              <div className="flex flex-wrap items-center gap-2">
                <p className="truncate text-base font-medium text-zinc-100">{profile.name}</p>
              </div>
              <p className="truncate text-xs text-zinc-400">{profile.email}</p>
            </div>
          </div>

          {/* Campos Nome e E-mail */}
          <div className="grid gap-5 sm:grid-cols-2">
            <form action={formAction} id="formUserName">
              <div className="space-y-2">
                <Label htmlFor="profile-name" className="text-zinc-300">
                  Nome completo
                </Label>
                <div className="relative">
                  <User className="pointer-events-none absolute top-1/2 left-3 h-4 w-4 -translate-y-1/2 text-zinc-500" />
                  <Input
                    id="profile-name"
                    name="name"
                    type="text"
                    disabled={pending}
                    defaultValue={profile.name}
                    placeholder="Seu nome"
                    className="border-zinc-800 bg-zinc-950/70 pl-9 text-zinc-100 placeholder:text-zinc-600 focus-visible:border-emerald-500/60 focus-visible:ring-emerald-500/20"
                  />
                </div>
                {!state.success && state.error && (
                  <p role="alert" className="text-xs text-red-400">
                    {state.error}
                  </p>
                )}
              </div>
            </form>

            <div className="space-y-2">
              <Label htmlFor="profile-email" className="text-zinc-300">
                E-mail
              </Label>
              <div className="relative">
                <Mail className="pointer-events-none absolute top-1/2 left-3 h-4 w-4 -translate-y-1/2 text-zinc-500" />
                <Input
                  id="profile-email"
                  name="email"
                  type="email"
                  disabled
                  defaultValue={profile.email}
                  placeholder="voce@exemplo.com"
                  className="border-zinc-800 bg-zinc-950/40 pl-9 text-zinc-400 opacity-75"
                />
              </div>
            </div>
          </div>
        </CardContent>
        <CardFooter className="flex items-center justify-between border-t border-zinc-800/60 bg-zinc-950/30 py-4">
          <p className="text-xs text-zinc-500">
            O e-mail principal é vinculado à sua conta e não pode ser alterado.
          </p>
          <ParticleButton
            type="submit"
            form="formUserName"
            disabled={pending}
            status={
              pending ? 'pending' : state.success ? 'success' : state.error ? 'error' : 'idle'
            }
            pendingLabel="Salvando..."
            successLabel="Nome atualizado!"
            errorLabel="Tente novamente"
            className="bg-emerald-600 font-medium text-white hover:bg-emerald-500"
          >
            Salvar alterações
          </ParticleButton>
        </CardFooter>
      </Card>
    </FadeIn>
  );
};
