export const TRANSACTION_TYPES = ['INCOME', 'EXPENSE'] as const;

export const PAYMENT_METHODS = [
  'PIX',
  'CASH',
  'DEBIT_CARD',
  'CREDIT_CARD',
  'BANK_TRANSFER',
] as const;

export const TRANSACTION_CATEGORIES = [
  'INCOME',
  'FOOD',
  'BILLS',
  'TRANSPORT',
  'LEISURE',
  'OTHER',
] as const;

export const CATEGORY_OPTIONS = [
  { value: 'INCOME', label: 'Renda' },
  { value: 'FOOD', label: 'Alimentação' },
  { value: 'BILLS', label: 'Contas' },
  { value: 'TRANSPORT', label: 'Transporte' },
  { value: 'LEISURE', label: 'Lazer' },
  { value: 'OTHER', label: 'Outros' },
] as const;

export const PAYMENT_OPTIONS = [
  { value: 'PIX', label: 'Pix' },
  { value: 'DEBIT_CARD', label: 'Débito' },
  { value: 'CREDIT_CARD', label: 'Cartão de crédito' },
  { value: 'CASH', label: 'Dinheiro' },
  { value: 'BANK_TRANSFER', label: 'Transferência' },
];
