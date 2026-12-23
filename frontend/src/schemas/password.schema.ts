import { z } from 'zod';

const newPasswordFields = {
  newPassword: z
    .string()
    .min(1, 'A nova senha é obrigatória.')
    .min(8, 'A senha deve ter pelo menos 8 caracteres.'),
  confirmNewPassword: z.string().min(1, 'Confirme sua nova senha.'),
};

const currentPasswordFields = {
  currentPassword: z
    .string()
    .min(1, 'Informe sua senha atual.')
    .min(8, 'A senha deve ter pelo menos 8 caracteres.'),
};

export const setPasswordSchema = z
  .object(newPasswordFields)
  .refine((data) => data.newPassword === data.confirmNewPassword, {
    message: 'As senhas não coincidem.',
    path: ['confirmNewPassword'],
  });

export const changePasswordSchema = z
  .object({
    ...currentPasswordFields,
    ...newPasswordFields,
  })
  .refine((data) => data.newPassword === data.confirmNewPassword, {
    message: 'As senhas não coincidem.',
    path: ['confirmNewPassword'],
  });

export const currentPasswordSchema = z.object(currentPasswordFields);

export type SetPasswordInput = z.infer<typeof setPasswordSchema>;
export type ChangePasswordInput = z.infer<typeof changePasswordSchema>;
