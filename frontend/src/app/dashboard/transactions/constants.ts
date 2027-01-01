import { PaymentMethod } from '@/types/transactions';

export const CATEGORY_OPTIONS = [
  { value: 'INCOME', label: 'Renda' },
  { value: 'FOOD', label: 'Alimentação' },
  { value: 'BILLS', label: 'Contas' },
  { value: 'TRANSPORT', label: 'Transporte' },
  { value: 'LEISURE', label: 'Lazer' },
  { value: 'OTHER', label: 'Outros' },
] as const;

export const PAYMENT_OPTIONS: { value: PaymentMethod; label: string }[] = [
  { value: 'PIX', label: 'Pix' },
  { value: 'DEBIT_CARD', label: 'Débito' },
  { value: 'CREDIT_CARD', label: 'Cartão de crédito' },
  { value: 'CASH', label: 'Dinheiro' },
  { value: 'BANK_TRANSFER', label: 'Transferência' },
];

export type TransactionCategory = (typeof CATEGORIES)[number];
