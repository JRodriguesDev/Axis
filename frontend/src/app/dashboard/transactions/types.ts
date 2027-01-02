import {TransactionType, TransactionCategoryType} from '@/common/types/finance'
import {BaseFormType} from '@/common/types/form'

export type Transaction = {
  id: string;
  title: string;
  category: TransactionCategoryType;
  date: string; // YYYY-MM-DD
  amount: number;
  type: TransactionType;
};

export type TransactionFormType = BaseFormType & {
  fields?: {
    type?: string;
    title?: string;
    amount?: string;
    date?: string;
    category?: string;
    paymentMethod?: string;
    installments?: string;
  };
};

