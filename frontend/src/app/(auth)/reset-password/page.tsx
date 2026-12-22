import Link from 'next/link';
import { ArrowLeft } from 'lucide-react';
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import GlitchText from '@/components/kokonutui/glitch-text';
import { FadeIn } from '@/app/_components/motions';
import { FormResetPassword } from './_components/form-reset';

type SearchParamsProps = {
  searchParams: Promise<{
    token?: string;
  }>;
};

const Page = async ({ searchParams }: SearchParamsProps) => {
  const { token = '' } = await searchParams;

  return (
    <FadeIn duration={0.5}>
      <Card className="border-zinc-800/80 bg-zinc-900/75 text-zinc-50 shadow-2xl backdrop-blur-xl">
        <CardHeader className="space-y-1 text-center">
          <CardTitle className="text-2xl font-bold tracking-tight">
            <GlitchText trigger="idle" intensity="strong" text="Redefinir senha" />
          </CardTitle>
          <CardDescription className="text-zinc-400">
            Escolha uma nova senha para acessar sua conta no Axis
          </CardDescription>
        </CardHeader>

        <CardContent>
          <FormResetPassword token={token} />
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
