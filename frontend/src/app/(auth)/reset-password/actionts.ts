'use server';

import { FormResetPasswordType } from '../types';
import { setPasswordSchema } from '@/schemas/password.schema';
import { getAuthErrorMessage } from '@/lib/betterAuth/auth-errors';
import { auth } from '@/lib/betterAuth/auth';
import { getFormString } from '@/lib/helpers/form.helper';

export const resetPasswordAction = async (
  _prevState: FormResetPasswordType,
  form: FormData
): Promise<FormResetPasswordType> => {
  const token = getFormString(form, 'token');

  if (!token) {
    return { success: false, error: 'Link inválido ou expirado. Solicite um novo.' };
  }

  const rawData = {
    newPassword: form.get('password'),
    confirmNewPassword: form.get('confirmPassword'),
  };

  const validationFields = setPasswordSchema.safeParse(rawData);

  if (!validationFields.success) {
    const error = validationFields.error.flatten().fieldErrors;
    return {
      success: false,
      fields: {
        password: error.newPassword?.[0],
        confirmPassword: error.confirmNewPassword?.[0],
      },
    };
  }

  const { newPassword } = validationFields.data;

  try {
    await auth.api.resetPassword({
      body: {
        newPassword: newPassword,
        token: token,
      },
    });
    return { success: true };
  } catch (error: unknown) {
    return {
      success: false,
      error:
        getAuthErrorMessage(error) ??
        'Erro interno ao Alterar a senha. Tente novamente mais tarde.',
    };
  }
};
