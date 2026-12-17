'use client';

import { useState } from 'react';
import {
  Lock,
  ShieldCheck,
  Smartphone,
  Laptop,
  Eye,
  EyeOff,
  QrCode,
  KeyRound,
  LogOut,
  CheckCircle2,
} from 'lucide-react';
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
import { Badge } from '@/components/ui/badge';
import { FadeIn } from '@/app/_components/motions';

export default function SecuritySettingsPage() {
  // Estados apenas visuais para testar interações antes de plugar o Better Auth
  const [showCurrentPassword, setShowCurrentPassword] = useState(false);
  const [showNewPassword, setShowNewPassword] = useState(false);
  const [isTwoFactorSetupOpen, setIsTwoFactorSetupOpen] = useState(false);
  const [twoFactorEnabled, setTwoFactorEnabled] = useState(false);

  const mockSessions = [
    {
      id: 'sess-1',
      device: 'Chrome no Windows 11',
      location: 'Minas Gerais, Brasil',
      ip: '187.45.120.14',
      lastActive: 'Ativo agora',
      current: true,
      type: 'desktop' as const,
    },
    {
      id: 'sess-2',
      device: 'Safari no iPhone',
      location: 'Minas Gerais, Brasil',
      ip: '187.45.120.89',
      lastActive: 'Há 2 horas',
      current: false,
      type: 'mobile' as const,
    },
  ];

  return (
    <div className="mx-auto max-w-3xl space-y-6">
      {/* Cabeçalho da Página */}
      <FadeIn duration={0.35}>
        <div className="space-y-1">
          <h1 className="text-2xl font-bold tracking-tight text-zinc-50">Segurança e Acesso</h1>
          <p className="text-sm text-zinc-400">
            Atualize sua senha, proteja sua conta com verificação em duas etapas e gerencie sessões
            ativas.
          </p>
        </div>
      </FadeIn>

      {/* Card 1: Alterar Senha */}
      <FadeIn duration={0.4} delay={0.05}>
        <Card className="border-zinc-800/80 bg-zinc-900/75 text-zinc-50 shadow-xl backdrop-blur-xl">
          <CardHeader>
            <CardTitle className="text-lg font-semibold">Alterar Senha</CardTitle>
            <CardDescription className="text-zinc-400">
              Use uma senha forte com pelo menos 8 caracteres, misturando letras e números.
            </CardDescription>
          </CardHeader>

          <CardContent className="space-y-4">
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
            </div>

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
                    type={showNewPassword ? 'text' : 'password'}
                    placeholder="••••••••"
                    className="border-zinc-800 bg-zinc-950/70 pl-9 text-zinc-100 placeholder:text-zinc-600 focus-visible:border-emerald-500/60 focus-visible:ring-emerald-500/20"
                  />
                </div>
              </div>
            </div>
          </CardContent>

          <CardFooter className="flex items-center justify-between border-t border-zinc-800/60 bg-zinc-950/30 py-4">
            <p className="text-xs text-zinc-500">
              Você pode encerrar outras sessões ao trocar a senha.
            </p>
            <Button
              type="button"
              className="bg-emerald-600 font-medium text-white hover:bg-emerald-500"
            >
              Atualizar senha
            </Button>
          </CardFooter>
        </Card>
      </FadeIn>

      {/* Card 2: Autenticação em Dois Fatores (2FA) */}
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

              {!twoFactorEnabled ? (
                <Button
                  type="button"
                  size="sm"
                  onClick={() => setIsTwoFactorSetupOpen((prev) => !prev)}
                  className="gap-1.5 bg-emerald-600 font-medium text-white hover:bg-emerald-500"
                >
                  <ShieldCheck className="h-4 w-4" />
                  <span>{isTwoFactorSetupOpen ? 'Cancelar' : 'Ativar 2FA'}</span>
                </Button>
              ) : (
                <Button
                  type="button"
                  variant="outline"
                  size="sm"
                  onClick={() => {
                    setTwoFactorEnabled(false);
                    setIsTwoFactorSetupOpen(false);
                  }}
                  className="border-zinc-800 bg-zinc-950/70 text-zinc-300 hover:border-red-500/40 hover:bg-red-500/10 hover:text-red-300"
                >
                  Desativar 2FA
                </Button>
              )}
            </div>

            <CardDescription className="text-zinc-400">
              Adicione uma camada extra de proteção usando um aplicativo autenticador (Google
              Authenticator, Authy ou 1Password).
            </CardDescription>
          </CardHeader>

          {isTwoFactorSetupOpen && !twoFactorEnabled && (
            <CardContent className="border-t border-zinc-800/70 pt-6">
              <div className="flex flex-col gap-6 rounded-xl border border-zinc-800/80 bg-zinc-950/60 p-5 sm:flex-row sm:items-center">
                {/* Placeholder visual do QR Code */}
                <div className="flex h-36 w-36 shrink-0 flex-col items-center justify-center rounded-xl border border-dashed border-zinc-700 bg-zinc-900/90 text-zinc-400">
                  <QrCode className="h-14 w-14 text-emerald-400/80" />
                  <span className="mt-2 text-[11px] text-zinc-500">QR Code TOTP</span>
                </div>

                <div className="flex-1 space-y-4">
                  <div className="space-y-1">
                    <p className="text-sm font-medium text-zinc-100">
                      1. Escaneie o QR Code no aplicativo
                    </p>
                    <p className="text-xs text-zinc-400">
                      Abra seu app autenticador, escaneie o código ao lado e digite os 6 dígitos
                      gerados abaixo.
                    </p>
                  </div>

                  <div className="flex flex-col gap-2.5 sm:flex-row sm:items-center">
                    <Input
                      type="text"
                      inputMode="numeric"
                      maxLength={6}
                      placeholder="000 000"
                      className="max-w-[180px] border-zinc-800 bg-zinc-900/90 text-center font-mono text-base tracking-[0.25em] text-zinc-100 placeholder:tracking-normal placeholder:text-zinc-600 focus-visible:border-emerald-500/60 focus-visible:ring-emerald-500/20"
                    />
                    <Button
                      type="button"
                      onClick={() => {
                        setTwoFactorEnabled(true);
                        setIsTwoFactorSetupOpen(false);
                      }}
                      className="bg-emerald-600 font-medium text-white hover:bg-emerald-500"
                    >
                      Confirmar e ativar
                    </Button>
                  </div>
                </div>
              </div>
            </CardContent>
          )}
        </Card>
      </FadeIn>
    </div>
  );
}
