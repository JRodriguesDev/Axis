'use client';

import { useState } from 'react';
import Link from 'next/link';
import {
  Sparkles,
  LayoutDashboard,
  Bot,
  ArrowLeftRight,
  TrendingUp,
  Settings,
  Plus,
  ArrowUpRight,
  ArrowDownRight,
  Send,
  LogOut,
} from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';

const navItems = [
  { href: '/dashboard', label: 'Visão Geral', icon: LayoutDashboard, active: true },
  { href: '/transactions', label: 'Transações', icon: ArrowLeftRight, active: false },
  { href: '/investments', label: 'Investimentos', icon: TrendingUp, active: false },
];

export default function DashboardPreviewPage() {
  const [prompt, setPrompt] = useState('');

  return (
    <div className="flex min-h-screen bg-zinc-950 p-3 text-zinc-50 sm:p-4">
      {/* Sidebar Flutuante Descolada ("Ilha" Lateral) */}
      <aside className="hidden w-64 shrink-0 flex-col justify-between rounded-2xl border border-zinc-800/80 bg-zinc-900/60 p-4 backdrop-blur-xl md:flex">
        <div className="space-y-6">
          {/* Logo Axis */}
          <div className="flex items-center gap-2.5 px-2 pt-1">
            <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-zinc-950 text-zinc-100 ring-1 ring-zinc-800">
              <Sparkles className="h-4 w-4" />
            </span>
            <span className="text-base font-semibold tracking-tight">Axis</span>
          </div>

          {/* Botão de Destaque para a Página Dedicada da IA */}
          <Link
            href="/ai"
            className="flex w-full items-center justify-center gap-2 rounded-xl bg-zinc-100 px-3 py-2.5 text-sm font-semibold text-zinc-950 shadow-sm transition-colors hover:bg-white"
          >
            <Bot className="h-4 w-4" />
            <span>Axis IA</span>
          </Link>

          {/* Navegação Principal */}
          <nav className="space-y-1">
            {navItems.map((item) => {
              const Icon = item.icon;
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={`flex items-center gap-3 rounded-xl px-3 py-2 text-sm font-medium transition-colors ${
                    item.active
                      ? 'bg-zinc-800/90 text-zinc-50'
                      : 'text-zinc-400 hover:bg-zinc-800/40 hover:text-zinc-200'
                  }`}
                >
                  <Icon className="h-4 w-4" />
                  <span>{item.label}</span>
                </Link>
              );
            })}
          </nav>
        </div>

        {/* Rodapé da Sidebar: Configurações + Usuário */}
        <div className="space-y-2 border-t border-zinc-800/70 pt-4">
          <Link
            href="/settings"
            className="flex items-center gap-3 rounded-xl px-3 py-2 text-sm font-medium text-zinc-400 transition-colors hover:bg-zinc-800/40 hover:text-zinc-200"
          >
            <Settings className="h-4 w-4" />
            <span>Configurações</span>
          </Link>

          <div className="flex items-center justify-between rounded-xl border border-zinc-800/70 bg-zinc-950/60 px-3 py-2">
            <div className="flex items-center gap-2.5 overflow-hidden">
              <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-zinc-800 text-xs font-semibold text-zinc-200">
                J
              </span>
              <div className="truncate">
                <p className="truncate text-xs font-medium text-zinc-200">José</p>
                <p className="truncate text-[11px] text-zinc-500">Conta ativa</p>
              </div>
            </div>

            <button
              type="button"
              title="Sair"
              className="rounded-lg p-1.5 text-zinc-500 transition-colors hover:bg-zinc-800 hover:text-red-400"
            >
              <LogOut className="h-3.5 w-3.5" />
            </button>
          </div>
        </div>
      </aside>

      {/* Área Principal à Direita */}
      <main className="flex flex-1 flex-col justify-between px-2 py-2 sm:px-6 sm:py-4">
        <div className="mx-auto w-full max-w-5xl space-y-6">
          {/* Cabeçalho da Página + Ações Manuais */}
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
            <div>
              <h1 className="text-2xl font-bold tracking-tight">Visão Geral</h1>
              <p className="text-sm text-zinc-400">
                Acompanhe seu patrimônio e delegue lançamentos ao Axis IA
              </p>
            </div>

            <div className="flex items-center gap-2.5">
              <Button
                variant="outline"
                className="border-zinc-800 bg-zinc-900/70 text-zinc-200 hover:bg-zinc-800"
              >
                <Plus className="mr-1.5 h-4 w-4" />
                Novo Investimento
              </Button>
              <Button className="bg-zinc-100 font-semibold text-zinc-950 hover:bg-white">
                <Plus className="mr-1.5 h-4 w-4" />
                Nova Transação
              </Button>
            </div>
          </div>

          {/* Bento Grid Superior */}
          <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
            <Card className="border-zinc-800/80 bg-zinc-900/60 backdrop-blur-xl">
              <CardHeader className="pb-2">
                <CardTitle className="text-xs font-medium uppercase tracking-wider text-zinc-400">
                  Patrimônio Total
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-1.5">
                <div className="text-3xl font-bold tracking-tight">R$ 66.400,00</div>
                <p className="flex items-center gap-1 text-xs text-emerald-400">
                  <ArrowUpRight className="h-3.5 w-3.5" />
                  +4,2% nos últimos 30 dias
                </p>
              </CardContent>
            </Card>

            <Card className="border-zinc-800/80 bg-zinc-900/60 backdrop-blur-xl">
              <CardHeader className="pb-2">
                <CardTitle className="text-xs font-medium uppercase tracking-wider text-zinc-400">
                  Fluxo do Mês
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-2.5">
                <div className="flex items-center justify-between text-sm">
                  <span className="flex items-center gap-1.5 text-zinc-300">
                    <ArrowUpRight className="h-4 w-4 text-emerald-400" />
                    Entradas
                  </span>
                  <span className="font-semibold">R$ 8.200,00</span>
                </div>
                <div className="flex items-center justify-between text-sm">
                  <span className="flex items-center gap-1.5 text-zinc-300">
                    <ArrowDownRight className="h-4 w-4 text-red-400" />
                    Saídas
                  </span>
                  <span className="font-semibold">R$ 3.410,00</span>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Bento Grid Inferior */}
          <div className="grid grid-cols-1 gap-4 lg:grid-cols-5">
            <Card className="border-zinc-800/80 bg-zinc-900/60 lg:col-span-3">
              <CardHeader className="flex flex-row items-center justify-between">
                <CardTitle className="text-base">Últimas Movimentações</CardTitle>
                <Link href="/transactions" className="text-xs text-zinc-400 hover:text-zinc-100">
                  Ver todas →
                </Link>
              </CardHeader>
              <CardContent className="space-y-2.5 text-sm">
                <div className="flex items-center justify-between rounded-xl border border-zinc-800/60 bg-zinc-950/60 px-3.5 py-2.5">
                  <div>
                    <p className="font-medium text-zinc-100">Mercado Livre</p>
                    <p className="text-xs text-zinc-500">Compras • Registrado via IA</p>
                  </div>
                  <span className="font-medium text-red-400">- R$ 189,90</span>
                </div>
                <div className="flex items-center justify-between rounded-xl border border-zinc-800/60 bg-zinc-950/60 px-3.5 py-2.5">
                  <div>
                    <p className="font-medium text-zinc-100">Dividendo MXRF11</p>
                    <p className="text-xs text-zinc-500">Proventos • Manual</p>
                  </div>
                  <span className="font-medium text-emerald-400">+ R$ 64,20</span>
                </div>
              </CardContent>
            </Card>

            <Card className="border-zinc-800/80 bg-zinc-900/60 lg:col-span-2">
              <CardHeader className="flex flex-row items-center justify-between">
                <CardTitle className="text-base">Carteira</CardTitle>
                <Link href="/investments" className="text-xs text-zinc-400 hover:text-zinc-100">
                  Detalhes →
                </Link>
              </CardHeader>
              <CardContent className="space-y-4 text-sm">
                <div className="space-y-1.5">
                  <div className="flex justify-between text-xs">
                    <span className="text-zinc-300">Renda Fixa</span>
                    <span className="text-zinc-400">55%</span>
                  </div>
                  <div className="h-2 w-full rounded-full bg-zinc-800">
                    <div className="h-2 w-[55%] rounded-full bg-zinc-100" />
                  </div>
                </div>
                <div className="space-y-1.5">
                  <div className="flex justify-between text-xs">
                    <span className="text-zinc-300">Fundos Imobiliários</span>
                    <span className="text-zinc-400">30%</span>
                  </div>
                  <div className="h-2 w-full rounded-full bg-zinc-800">
                    <div className="h-2 w-[30%] rounded-full bg-emerald-400" />
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>

        {/* Atalho Direto para /ai (Sem transição complexa) */}
        <div className="mx-auto mt-6 w-full max-w-5xl">
          <form
            action="/ai"
            className="flex items-center gap-2 rounded-2xl border border-zinc-800 bg-zinc-900/80 p-2 backdrop-blur-xl"
          >
            <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-xl bg-zinc-800 text-zinc-200">
              <Bot className="h-4 w-4" />
            </span>
            <Input
              name="prompt"
              value={prompt}
              onChange={(e) => setPrompt(e.target.value)}
              placeholder="Pergunte ou peça algo ao Axis IA (Enter abre /ai)..."
              className="border-0 bg-transparent text-sm text-zinc-100 placeholder:text-zinc-500 focus-visible:ring-0"
            />
            <Button
              type="submit"
              size="sm"
              className="shrink-0 rounded-xl bg-zinc-100 text-zinc-950 hover:bg-white"
            >
              <Send className="h-3.5 w-3.5" />
            </Button>
          </form>
        </div>
      </main>
    </div>
  );
}
