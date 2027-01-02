'use server';

import { TransactionFormType } from '@/app/dashboard/transactions/types';
import { createTransactionSchema } from '@/schemas/transaction.schema';
import { headers } from 'next/headers';
import { auth } from '@/lib/betterAuth/auth';

const API_URL = process.env.API_URL ?? 'http://axis-backend-dev:8080';

export const createTransactionAction = async (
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
    installments: form.get('installments') || undefined,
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

  const reqHeaders = await headers();
  const tokenData = await auth.api.getToken({ headers: reqHeaders });

  if (!tokenData?.token) {
    return {
      success: false,
      error: 'Sessão expirada. Faça login novamente.',
    };
  }

  try {
    const response = await fetch(`${API_URL}/transaction`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${tokenData.token}`,
      },
      body: JSON.stringify(validationFields.data),
    });

    if (response.status === 401) {
      return {
        success: false,
        error: 'Não autorizado. Faça login novamente.',
      };
    }

    if (!response.ok) {
      return {
        success: false,
        error: 'Não foi possível salvar a movimentação.',
      };
    }
  } catch {
    return {
      success: false,
      error: 'Erro de comunicação com o servidor.',
    };
  }

  return { success: true };
};
