'use server';

import { PasswordFormType, TwoFactorFormType } from './types';
import { auth } from '@/lib/betterAuth/auth';
import {
  changePasswordSchema,
  setPasswordSchema,
  currentPasswordSchema,
} from '@/schemas/password.schema';
import { headers } from 'next/headers';
import { getAuthErrorMessage } from '@/lib/betterAuth/auth-errors';
import { revalidatePath } from 'next/cache';
import { getFormString } from '@/lib/helpers/form.helper';

export const setPasswordAction = async (
  prevState: PasswordFormType,
  form: FormData
): Promise<PasswordFormType> => {
  const rawData = {
    newPassword: form.get('newPassword'),
    confirmNewPassword: form.get('confirmNewPassword'),
  };

  const validationFields = setPasswordSchema.safeParse(rawData);

  if (!validationFields.success) {
    const errors = validationFields.error.flatten().fieldErrors;
    return {
      success: false,
      fields: {
        newPassword: errors.newPassword?.[0],
        confirmNewPassword: errors.confirmNewPassword?.[0],
      },
    };
  }

  const { newPassword } = validationFields.data;

  try {
    const reqHeaders = await headers();
    const accounts = await auth.api.listUserAccounts({ headers: reqHeaders });
    const hasPassword = accounts.some((acc) => acc.providerId === 'credential');

    if (hasPassword) {
      return {
        success: false,
        error: 'Sua conta já possui uma senha. Use a opção de alterar senha.',
      };
    }

    await auth.api.setPassword({
      body: {
        newPassword: newPassword,
      },
      headers: reqHeaders,
    });
    revalidatePath('/dashboard/settings/security');
    return { success: true };
  } catch (error: unknown) {
    return {
      success: false,
      error: getAuthErrorMessage(error) ?? 'Não foi possível salvar a senha. Tente novamente.',
    };
  }
};

export const changePasswordAction = async (
  prevState: PasswordFormType,
  form: FormData
): Promise<PasswordFormType> => {
  const rawData = {
    currentPassword: getFormString(form, 'currentPassword'),
    newPassword: form.get('newPassword'),
    confirmNewPassword: form.get('confirmNewPassword'),
  };

  const validationFields = changePasswordSchema.safeParse(rawData);

  if (!validationFields.success) {
    const errors = validationFields.error.flatten().fieldErrors;
    return {
      success: false,
      fields: {
        currentPassword: errors.currentPassword?.[0],
        newPassword: errors.newPassword?.[0],
        confirmNewPassword: errors.confirmNewPassword?.[0],
      },
    };
  }

  const { newPassword } = validationFields.data;

  try {
    const reqHeaders = await headers();
    await auth.api.changePassword({
      body: {
        newPassword: newPassword,
        currentPassword: rawData.currentPassword,
        revokeOtherSessions: false,
      },
      headers: reqHeaders,
    });
    revalidatePath('/dashboard/settings/security');
    return { success: true };
  } catch (error: unknown) {
    return {
      success: false,
      error: getAuthErrorMessage(error) ?? 'Não foi possível salvar a senha. Tente novamente.',
    };
  }
};

export const enableTwoFactorAction = async (
  prevState: TwoFactorFormType,
  form: FormData
): Promise<TwoFactorFormType> => {
  const rawData = {
    currentPassword: form.get('password'),
  };

  const validationField = currentPasswordSchema.safeParse(rawData);

  if (!validationField.success) {
    const error = validationField.error.flatten().fieldErrors;
    return {
      success: false,
      error: error.currentPassword?.[0],
    };
  }

  const { currentPassword } = validationField.data;

  try {
    const reqHeaders = await headers();
    await auth.api.enableTwoFactor({
      body: {
        password: currentPassword,
        method: 'otp',
      },
      headers: reqHeaders,
    });
    revalidatePath('/dashboard/settings/security');
    return { success: true };
  } catch (error: unknown) {
    return {
      success: false,
      error: getAuthErrorMessage(error) ?? 'Não foi possível ativar o 2FA. Tente novamente.',
    };
  }
};

export const disableTwoFactorAction = async (
  prevState: TwoFactorFormType,
  form: FormData
): Promise<TwoFactorFormType> => {
  const rawData = {
    currentPassword: form.get('password'),
  };

  const validationField = currentPasswordSchema.safeParse(rawData);

  if (!validationField.success) {
    const error = validationField.error.flatten().fieldErrors;
    return {
      success: false,
      error: error.currentPassword?.[0],
    };
  }

  const { currentPassword } = validationField.data;

  try {
    const reqHeaders = await headers();
    await auth.api.disableTwoFactor({
      body: {
        password: currentPassword,
      },
      headers: reqHeaders,
    });
    revalidatePath('/dashboard/settings/security');
    return { success: true };
  } catch (error: unknown) {
    return {
      success: false,
      error: getAuthErrorMessage(error) ?? 'Não foi possível desativar o 2FA. Tente novamente.',
    };
  }
};
