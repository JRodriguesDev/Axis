import { z } from 'zod';

export const loginSchema = z.object({
  email: z.string().trim().min(1, 'O email e obrigatorio').email('Digite um email valido'),
  password: z.string().min(8, 'A senha deve ter pelo menos 6 caracteres'),
});

export const registerSchema = z
  .object({
    name: z.string().trim().min(2, 'O nome deve ter pelo menos 2 caracteres'),
    email: z.string().trim().min(1, 'O email e obrigatorio').email('Digite um email valido'),
    password: z.string().min(8, 'A senha deve conter no minimo 8 caracteres'),
    confirmPassword: z.string().min(1, 'Confirme sua senha'),
  })
  .refine((data) => data.password === data.confirmPassword, {
    message: 'As senhas não coincidem',
    path: ['confirmPassword'],
  });

export type LoginSchemaType = z.infer<typeof loginSchema>;
export type RegisterSchemaType = z.infer<typeof registerSchema>;
