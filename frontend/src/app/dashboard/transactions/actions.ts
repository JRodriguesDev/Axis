'use server';

import { TransactionFormType } from './types';
import { createTransactionSchema } from '@/schemas/transaction.schema';

export const createTransactionIncomeAction = async (
  _prevState: TransactionFormType,
  form: FormData
): Promise<TransactionFormType> => {
  const rawData = {
    type: form.get('type'),
    title: form.get('title'),
    amount: form.get('amount'),
    date: form.get('date'),
    category: form.get('category'),
    paymentMethod: form.get('paymentMethod'),
    installments: form.get('installments'),
  };

  const validationFields = createTransactionSchema.safeParse(rawData);
  if (!validationFields.success) {
    const errors = validationFields.error.flatten().fieldErrors;
    return {
      success: false,
      fields: {
        type: errors.type?.[0],
        title: errors.title?.[0],
        amount: errors.amount?.[0],
        category: errors.category?.[0],
        date: errors.date?.[0],
        installments: errors.installments?.[0],
        paymentMethod: errors.paymentMethod?.[0],
      },
    };
  }

  console.log(validationFields.data);

  return { success: true };
};

export const createTransactionExpenseAction = async (
  _prevState: TransactionFormType,
  form: FormData
): Promise<TransactionFormType> => {
  const rawData = {
    type: form.get('type'),
    title: form.get('title'),
    amount: form.get('amount'),
    date: form.get('date'),
    category: form.get('category'),
    paymentMethod: form.get('paymentMethod'),
    installments: form.get('installments'),
  };

  const validationFields = createTransactionSchema.safeParse(rawData);
  if (!validationFields.success) {
    const errors = validationFields.error.flatten().fieldErrors;
    return {
      success: false,
      fields: {
        type: errors.type?.[0],
        title: errors.title?.[0],
        amount: errors.amount?.[0],
        category: errors.category?.[0],
        date: errors.date?.[0],
        installments: errors.installments?.[0],
        paymentMethod: errors.paymentMethod?.[0],
      },
    };
  }

  console.log(validationFields.data);

  return { success: true };
};
