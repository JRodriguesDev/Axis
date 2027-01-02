'use client';

import { useMemo, useState } from 'react';
import { ArrowDownLeft, ArrowUpRight, Wallet } from 'lucide-react';
import { CountUpValue } from '../../_components/count-up-value';
import { SpotlightCard } from '../../_components/spotlight-card';
import { Transaction } from '../types';
import {TransactionType} from '@/common/types/finance'

const INITIAL_TRANSACTIONS: Transaction[] = [
  {
    id: '1',
    title: 'Salário Mensal',
    category: 'BILLS',
    date: '2026-12-20',
    amount: 6500,
    type: 'INCOME',
  },
  {
    id: '2',
    title: 'Supermercado',
    category: 'FOOD',
    date: '2026-12-20',
    amount: 482.5,
    type: 'EXPENSE',
  },
  {
    id: '3',
    title: 'Freelance UI/UX',
    category: 'BILLS',
    date: '2026-12-18',
    amount: 1850,
    type: 'INCOME',
  },
  {
    id: '4',
    title: 'Conta de Energia',
    category: 'BILLS',
    date: '2026-12-18',
    amount: 214.9,
    type: 'EXPENSE',
  },
  {
    id: '5',
    title: 'Assinatura Streaming',
    category: 'LEISURE',
    date: '2026-12-15',
    amount: 59.9,
    type: 'EXPENSE',
  },
  {
    id: '6',
    title: 'Internet Fibra',
    category: 'BILLS',
    date: '2026-12-15',
    amount: 119.9,
    type: 'EXPENSE',
  },
];

export const OverviewTransaction = () => {
  const [items, setItems] = useState<Transaction[]>(INITIAL_TRANSACTIONS);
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

  const totals = useMemo(() => {
    const income = filtered
      .filter((t) => t.type === 'INCOME')
      .reduce((acc, t) => acc + t.amount, 0);
    const expense = filtered
      .filter((t) => t.type === 'EXPENSE')
      .reduce((acc, t) => acc + t.amount, 0);
    return { income, expense, balance: income - expense };
  }, [filtered]);

  return (
    <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
      <SpotlightCard>
        <div className="flex items-center justify-between">
          <span className="text-sm text-zinc-400">Entradas</span>
          <ArrowDownLeft className="h-4 w-4 text-emerald-400" />
        </div>
        <div className="mt-2 text-2xl font-bold text-emerald-400">
          <CountUpValue value={totals.income} />
        </div>
      </SpotlightCard>

      <SpotlightCard>
        <div className="flex items-center justify-between">
          <span className="text-sm text-zinc-400">Saídas</span>
          <ArrowUpRight className="h-4 w-4 text-rose-400" />
        </div>
        <div className="mt-2 text-2xl font-bold text-rose-400">
          <CountUpValue value={totals.expense} />
        </div>
      </SpotlightCard>

      <SpotlightCard>
        <div className="flex items-center justify-between">
          <span className="text-sm text-zinc-400">Saldo do período</span>
          <Wallet className="h-4 w-4 text-zinc-300" />
        </div>
        <div
          className={`mt-2 text-2xl font-bold ${
            totals.balance >= 0 ? 'text-zinc-50' : 'text-rose-400'
          }`}
        >
          <CountUpValue value={totals.balance} />
        </div>
      </SpotlightCard>
    </div>
  );
};
