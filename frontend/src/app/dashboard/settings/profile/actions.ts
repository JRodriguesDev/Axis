'use server';

import { UserNameFormType } from './types';
import { nameSchema } from '@/schemas/profile-schema';
import { getAuthErrorMessage } from '@/lib/betterAuth/auth-errors';
import { auth } from '@/lib/betterAuth/auth';
import { headers } from 'next/headers';
import { revalidatePath } from 'next/cache';

export const changeUserNameAction = async (
  _prevState: UserNameFormType,
  form: FormData
): Promise<UserNameFormType> => {
  const rawData = {
    name: form.get('name'),
  };

  const validationField = nameSchema.safeParse(rawData);
  if (!validationField.success) {
    const error = validationField.error.flatten().fieldErrors;
    return {
      success: false,
      error: error.name?.[0],
    };
  }

  const { name } = validationField.data;

  try {
    const reqHeaders = await headers();
    await auth.api.updateUser({
      body: { name },
      headers: reqHeaders,
    });
    revalidatePath('/dashboard/settings/profile');
    return { success: true };
  } catch (error: unknown) {
    return {
      success: false,
      error: getAuthErrorMessage(error) ?? 'Não foi possível salvar a senha. Tente novamente.',
    };
  }
};
