import {
  PAYMENT_METHODS,
  TRANSACTION_CATEGORIES,
  TRANSACTION_TYPES,
} from '../constants/finance';

export type PaymentMethodType = (typeof PAYMENT_METHODS)[number]
export type TransactionCategoryType = (typeof TRANSACTION_CATEGORIES)[number]
export type TransactionType = (typeof TRANSACTION_TYPES)[number]