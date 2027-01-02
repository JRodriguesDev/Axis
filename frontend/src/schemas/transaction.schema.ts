import { z } from 'zod';
import { TRANSACTION_CATEGORIES, PAYMENT_METHODS, TRANSACTION_TYPES } from '@/common/constants/finance';

export const createTransactionSchema = z.object({
  type: z.enum(TRANSACTION_TYPES, { message: 'Selecione um tipo válido' }),
  title: z.string().trim().min(1, 'Informe uma descrição.').max(100),
  amount: z
    .string()
    .min(1, 'Informe um valor.')
    .transform((val) => val.replace(',', '.'))
    .refine((val) => Number(val) > 0, 'O valor deve ser maior que zero.'),
  date: z.string().regex(/^\d{4}-\d{2}-\d{2}$/, 'Data inválida.'),
  category: z.enum(TRANSACTION_CATEGORIES, { message: 'Selecione uma categoria válida.' }),
  paymentMethod: z.enum(PAYMENT_METHODS, {
    message: 'Selecione um metodo de pagamento válida.',
  }),
  installments: z.coerce.number().int().min(1).max(64).optional(),
});

export const updateTransactionSchema = createTransactionSchema.extend({
  id: z.string().uuid('ID inválido.'),
});

export type CreateTransactionInput = z.infer<typeof createTransactionSchema>;
export type UpdateTransactionInput = z.infer<typeof updateTransactionSchema>;
