import { PaymentMethod } from '@/types/transactions';

export const CATEGORIES = [
  'Renda',
  'Alimentação',
  'Moradia',
  'Transporte',
  'Lazer',
  'Outros',
] as const;

export const PAYMENT_OPTIONS: { value: PaymentMethod; label: string }[] = [
  { value: 'PIX', label: 'Pix' },
  { value: 'DEBIT_CARD', label: 'Débito' },
  { value: 'CREDIT_CARD', label: 'Cartão de crédito' },
  { value: 'CASH', label: 'Dinheiro' },
  { value: 'BANK_TRANSFER', label: 'Transferência' },
];

export type TransactionCategory = (typeof CATEGORIES)[number];
