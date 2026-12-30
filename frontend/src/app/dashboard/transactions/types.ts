export type TransactionType = 'income' | 'expense';

export type Transaction = {
  id: string;
  title: string;
  category: string;
  date: string; // YYYY-MM-DD
  amount: number;
  type: TransactionType;
};

export type TransactionFormType = {
  success: boolean;
  error?: string;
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
