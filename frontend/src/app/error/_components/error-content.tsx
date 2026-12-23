'use client';

import Link from 'next/link';
import { useSearchParams } from 'next/navigation';
import { AlertTriangle, ArrowLeft } from 'lucide-react';
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';

export const ErrorContent = () => {
  const code = useSearchParams().get('error');

  let title = 'Não foi possível continuar';
  let description = 'Ocorreu um erro inesperado. Volte e tente novamente.';

  switch (code) {
    case 'email_does_not_match':
      title = 'E-mail diferente da conta atual';
      description = 'A conta Google selecionada precisa ter o mesmo e-mail da sua conta atual.';
      break;
    case 'access_denied':
      title = 'Acesso cancelado';
      description = 'Você cancelou a autorização antes de concluir.';
      break;
    case 'state_mismatch':
      title = 'Solicitação expirada';
      description = 'A sessão de autenticação expirou. Tente novamente.';
      break;
    case 'account_not_linked':
      title = 'Conta não vinculada';
      description = 'Entre com e-mail e senha e vincule o provedor no seu perfil.';
      break;
    case 'account_already_linked_to_different_user':
      title = 'Conta já vinculada';
      description = 'Esta conta Google já está vinculada a outro usuário na plataforma.';
      break;
    case 'account_not_linked':
      title = 'Conta já cadastrada com e-mail e senha';
      description =
        'Já existe uma conta usando este e-mail. Entre com sua senha e vincule sua conta Google nas configurações do perfil.';
      break;
    default:
      break;
  }

  return (
    <Card className="w-full max-w-md border-zinc-800/80 bg-zinc-900/75 text-zinc-50 shadow-2xl backdrop-blur-xl">
      <CardHeader className="flex flex-col items-center gap-2 text-center">
        <div className="flex h-11 w-11 items-center justify-center rounded-full border border-red-500/30 bg-red-500/10 text-red-400">
          <AlertTriangle className="h-5 w-5" />
        </div>
        <CardTitle className="text-lg font-bold">{title}</CardTitle>
      </CardHeader>

      <CardContent className="text-center text-sm text-zinc-300">{description}</CardContent>

      <CardFooter className="flex justify-center gap-3 border-t border-zinc-800/60 bg-zinc-950/30 py-4">
        <Button
          type="button"
          variant="outline"
          className="gap-1.5 border-zinc-700 bg-zinc-900 text-zinc-100 hover:bg-zinc-800"
        >
          <ArrowLeft className="h-4 w-4" />
          Voltar
        </Button>

        <Button className="bg-zinc-100 text-zinc-950 hover:bg-white">
          <Link href="/login">Ir para o Login</Link>
        </Button>
      </CardFooter>
    </Card>
  );
};
