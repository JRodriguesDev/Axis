'use client';

import React, { useEffect, useMemo, useRef, useState } from 'react';
import { CreditCard, Trash2 } from 'lucide-react';
import { formatBRL, formatDateLabel } from '@/lib/helpers/format.helper';

type TransactionType = 'income' | 'expense';
type ViewMode = 'table' | 'statement' | 'cards';

interface Transaction {
  id: string;
  title: string;
  category: string;
  date: string; // YYYY-MM-DD
  amount: number;
  type: TransactionType;
}

const INITIAL_TRANSACTIONS: Transaction[] = [
  {
    id: '1',
    title: 'Salário Mensal',
    category: 'Renda',
    date: '2026-12-20',
    amount: 6500,
    type: 'income',
  },
  {
    id: '2',
    title: 'Supermercado',
    category: 'Alimentação',
    date: '2026-12-20',
    amount: 482.5,
    type: 'expense',
  },
  {
    id: '3',
    title: 'Freelance UI/UX',
    category: 'Renda',
    date: '2026-12-18',
    amount: 1850,
    type: 'income',
  },
  {
    id: '4',
    title: 'Conta de Energia',
    category: 'Moradia',
    date: '2026-12-18',
    amount: 214.9,
    type: 'expense',
  },
  {
    id: '5',
    title: 'Assinatura Streaming',
    category: 'Lazer',
    date: '2026-12-15',
    amount: 59.9,
    type: 'expense',
  },
  {
    id: '6',
    title: 'Internet Fibra',
    category: 'Moradia',
    date: '2026-12-15',
    amount: 119.9,
    type: 'expense',
  },
];

const CATEGORIES = ['Renda', 'Alimentação', 'Moradia', 'Transporte', 'Lazer', 'Outros'];

export const Transactions = () => {
  const [items, setItems] = useState<Transaction[]>(INITIAL_TRANSACTIONS);
  const [viewMode, setViewMode] = useState<ViewMode>('table');
  const [search, setSearch] = useState('');
  const [typeFilter, setTypeFilter] = useState<'all' | TransactionType>('all');
  const [categoryFilter, setCategoryFilter] = useState('all');

  const filtered = useMemo(() => {
    return items
      .filter((t) => {
        const matchSearch =
          t.title.toLowerCase().includes(search.toLowerCase()) ||
          t.category.toLowerCase().includes(search.toLowerCase());
        const matchType = typeFilter === 'all' || t.type === typeFilter;
        const matchCategory = categoryFilter === 'all' || t.category === categoryFilter;
        return matchSearch && matchType && matchCategory;
      })
      .sort((a, b) => b.date.localeCompare(a.date));
  }, [items, search, typeFilter, categoryFilter]);

  const groupedByDate = useMemo(() => {
    const map = new Map<string, Transaction[]>();
    for (const item of filtered) {
      const list = map.get(item.date) ?? [];
      list.push(item);
      map.set(item.date, list);
    }
    return Array.from(map.entries());
  }, [filtered]);

  const handleDelete = (id: string) => {
    setItems((prev) => prev.filter((item) => item.id !== id));
  };
  return (
    <>
      {filtered.length === 0 ? (
        <div className="rounded-xl border border-dashed border-zinc-800 bg-zinc-900/40 p-10 text-center text-sm text-zinc-400">
          Nenhuma movimentação encontrada para os filtros atuais.
        </div>
      ) : viewMode === 'table' ? (
        <div className="overflow-x-auto rounded-xl border border-zinc-800/80 bg-zinc-900/75 backdrop-blur-xl">
          <table className="w-full text-left text-sm">
            <thead className="border-b border-zinc-800 text-xs text-zinc-400">
              <tr>
                <th className="px-4 py-3 font-medium">Descrição</th>
                <th className="px-4 py-3 font-medium">Categoria</th>
                <th className="px-4 py-3 font-medium">Data</th>
                <th className="px-4 py-3 text-right font-medium">Valor</th>
                <th className="px-4 py-3 text-right font-medium">Ação</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-zinc-800/60">
              {filtered.map((item) => (
                <tr key={item.id} className="transition hover:bg-zinc-800/40">
                  <td className="px-4 py-3 font-medium text-zinc-100">{item.title}</td>
                  <td className="px-4 py-3">
                    <span className="rounded-full border border-zinc-700/80 bg-zinc-800/70 px-2.5 py-0.5 text-xs text-zinc-300">
                      {item.category}
                    </span>
                  </td>
                  <td className="px-4 py-3 text-zinc-400">{formatDateLabel(item.date)}</td>
                  <td
                    className={`px-4 py-3 text-right font-semibold ${
                      item.type === 'income' ? 'text-emerald-400' : 'text-rose-400'
                    }`}
                  >
                    {item.type === 'income' ? '+' : '-'} {formatBRL(item.amount)}
                  </td>
                  <td className="px-4 py-3 text-right">
                    <button
                      type="button"
                      onClick={() => handleDelete(item.id)}
                      aria-label={`Excluir ${item.title}`}
                      className="rounded-md p-1.5 text-zinc-500 transition hover:bg-zinc-800 hover:text-rose-400"
                    >
                      <Trash2 className="h-4 w-4" />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      ) : viewMode === 'statement' ? (
        <div className="space-y-4">
          {groupedByDate.map(([dateKey, dayItems]) => {
            const subtotal = dayItems.reduce(
              (acc, t) => acc + (t.type === 'income' ? t.amount : -t.amount),
              0
            );
            return (
              <div
                key={dateKey}
                className="overflow-hidden rounded-xl border border-zinc-800/80 bg-zinc-900/75"
              >
                <div className="flex items-center justify-between border-b border-zinc-800/80 bg-zinc-900 px-4 py-2.5 text-xs">
                  <span className="font-medium text-zinc-300">{formatDateLabel(dateKey)}</span>
                  <span className={subtotal >= 0 ? 'text-emerald-400' : 'text-rose-400'}>
                    Subtotal: {subtotal >= 0 ? '+' : ''}
                    {formatBRL(subtotal)}
                  </span>
                </div>
                <div className="divide-y divide-zinc-800/60">
                  {dayItems.map((item) => (
                    <div
                      key={item.id}
                      className="flex items-center justify-between px-4 py-3 transition hover:bg-zinc-800/40"
                    >
                      <div className="flex items-center gap-3">
                        <div
                          className={`flex h-9 w-9 items-center justify-center rounded-lg ${
                            item.type === 'income'
                              ? 'bg-emerald-500/10 text-emerald-400'
                              : 'bg-rose-500/10 text-rose-400'
                          }`}
                        >
                          <CreditCard className="h-4 w-4" />
                        </div>
                        <div>
                          <p className="text-sm font-medium text-zinc-100">{item.title}</p>
                          <p className="text-xs text-zinc-400">{item.category}</p>
                        </div>
                      </div>
                      <div className="flex items-center gap-3">
                        <span
                          className={`text-sm font-semibold ${
                            item.type === 'income' ? 'text-emerald-400' : 'text-rose-400'
                          }`}
                        >
                          {item.type === 'income' ? '+' : '-'} {formatBRL(item.amount)}
                        </span>
                        <button
                          type="button"
                          onClick={() => handleDelete(item.id)}
                          className="rounded-md p-1.5 text-zinc-500 transition hover:bg-zinc-800 hover:text-rose-400"
                        >
                          <Trash2 className="h-4 w-4" />
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            );
          })}
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {filtered.map((item) => (
            <div
              key={item.id}
              className="flex flex-col justify-between rounded-xl border border-zinc-800/80 bg-zinc-900/75 p-4 transition hover:border-zinc-700"
            >
              <div className="flex items-start justify-between gap-2">
                <div>
                  <p className="text-sm font-semibold text-zinc-100">{item.title}</p>
                  <p className="mt-0.5 text-xs text-zinc-400">
                    {item.category} • {formatDateLabel(item.date)}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => handleDelete(item.id)}
                  className="rounded-md p-1 text-zinc-500 transition hover:bg-zinc-800 hover:text-rose-400"
                >
                  <Trash2 className="h-4 w-4" />
                </button>
              </div>
              <div
                className={`mt-4 text-lg font-bold ${
                  item.type === 'income' ? 'text-emerald-400' : 'text-rose-400'
                }`}
              >
                {item.type === 'income' ? '+' : '-'} {formatBRL(item.amount)}
              </div>
            </div>
          ))}
        </div>
      )}
    </>
  );
};
