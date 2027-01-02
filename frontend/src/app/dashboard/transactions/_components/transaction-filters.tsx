'use client';

import { useState } from 'react';
import { LayoutGrid, List, Search, Table2 } from 'lucide-react';
import { TransactionType } from '@/common/types/finance';
import { CATEGORY_OPTIONS } from '@/common/constants/finance';

type ViewMode = 'table' | 'statement' | 'cards';

export const TransactionFilters = () => {
  const [viewMode, setViewMode] = useState<ViewMode>('table');
  const [search, setSearch] = useState('');
  const [typeFilter, setTypeFilter] = useState<'all' | TransactionType>('all');
  const [categoryFilter, setCategoryFilter] = useState('all');

  return (
    <div className="flex flex-col gap-3 rounded-xl border border-zinc-800/80 bg-zinc-900/60 p-3 lg:flex-row lg:items-center lg:justify-between">
      <div className="flex flex-1 flex-col gap-2 sm:flex-row sm:items-center">
        <div className="relative flex-1">
          <Search className="pointer-events-none absolute top-1/2 left-3 h-4 w-4 -translate-y-1/2 text-zinc-500" />
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Buscar descrição ou categoria..."
            className="h-9 w-full rounded-lg border border-zinc-800 bg-zinc-950/80 pr-3 pl-9 text-sm text-zinc-100 placeholder:text-zinc-500 focus:border-zinc-600 focus:outline-none"
          />
        </div>

        <select
          value={typeFilter}
          onChange={(e) => setTypeFilter(e.target.value as 'all' | TransactionType)}
          className="h-9 rounded-lg border border-zinc-800 bg-zinc-950/80 px-3 text-sm text-zinc-200 focus:border-zinc-600 focus:outline-none"
        >
          <option value="all">Todos os tipos</option>
          <option value="income">Entradas</option>
          <option value="expense">Saídas</option>
        </select>

        <select
          value={categoryFilter}
          onChange={(e) => setCategoryFilter(e.target.value)}
          className="h-9 rounded-lg border border-zinc-800 bg-zinc-950/80 px-3 text-sm text-zinc-200 focus:border-zinc-600 focus:outline-none"
        >
          <option value="all">Todas categorias</option>
          {CATEGORY_OPTIONS.map((cat) => (
            <option key={cat.value} value={cat.value}>
              {cat.label}
            </option>
          ))}
        </select>
      </div>

      {/* Toggle: Tabela | Extrato | Cards */}
      <div className="inline-flex rounded-lg border border-zinc-800 bg-zinc-950/80 p-1">
        {[
          { id: 'table' as const, label: 'Tabela', icon: Table2 },
          { id: 'statement' as const, label: 'Extrato', icon: List },
          { id: 'cards' as const, label: 'Cards', icon: LayoutGrid },
        ].map(({ id, label, icon: Icon }) => (
          <button
            key={id}
            type="button"
            onClick={() => setViewMode(id)}
            className={`inline-flex items-center gap-1.5 rounded-md px-3 py-1.5 text-xs font-medium transition ${
              viewMode === id ? 'bg-zinc-800 text-zinc-50' : 'text-zinc-400 hover:text-zinc-200'
            }`}
          >
            <Icon className="h-3.5 w-3.5" />
            {label}
          </button>
        ))}
      </div>
    </div>
  );
};
