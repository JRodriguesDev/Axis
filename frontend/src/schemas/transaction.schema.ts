import { z } from 'zod';
import { PaymentMethod, TransactionType } from '@/types/transactions';
import { TransactionCategory, CATEGORIES } from '@/app/dashboard/transactions/constants';
import { Prisma } from '@/generated/client';

export const createTransactionSchema = z.object({
  type: z.nativeEnum(TransactionType, { message: 'Selecione um tipo válido' }),
  title: z.string().trim().min(1, 'Informe uma descrição.').max(100),
  amount: z
    .string()
    .min(1, 'Informe um valor.')
    .transform((val) => val.replace(',', '.'))
    .refine((val) => Number(val) > 0, 'O valor deve ser maior que zero.')
    .transform((val) => new Prisma.Decimal(val)),
  date: z
    .string()
    .regex(/^\d{4}-\d{2}-\d{2}$/, 'Data inválida.')
    .transform((val) => new Date(`${val}T12:00:00.000Z`)),
  category: z.enum(CATEGORIES, { message: 'Selecione uma categoria válida.' }),
  paymentMethod: z.nativeEnum(PaymentMethod, {
    message: 'Selecione um metodo de pagamento válida.',
  }),
  installments: z.coerce.number().int().min(1).max(64).optional(),
});

export const updateTransactionSchema = createTransactionSchema.extend({
  id: z.string().uuid('ID inválido.'),
});

export type CreateTransactionInput = z.infer<typeof createTransactionSchema>;
export type UpdateTransactionInput = z.infer<typeof updateTransactionSchema>;
