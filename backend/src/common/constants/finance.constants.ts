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
