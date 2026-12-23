'use server';

import { FormRegisterType, FormLoginType } from './types';
import { loginSchema, registerSchema } from '@/schemas/auth.schema';
import { auth } from '@/lib/betterAuth/auth';
import { headers } from 'next/headers';
import { redirect } from 'next/navigation';
import { getAuthErrorMessage } from '@/lib/betterAuth/auth-errors';
import { getFormString } from '@/lib/helpers/form.helper';

export const registerFormAction = async (
  _prevState: FormRegisterType,
  form: FormData
): Promise<FormRegisterType> => {
  const rawData = {
    name: getFormString(form, 'name'),
    email: getFormString(form, 'email'),
    password: getFormString(form, 'password'),
    confirmPassword: getFormString(form, 'confirmPassword'),
  };

  const validationFields = registerSchema.safeParse(rawData);

  if (!validationFields.success) {
    const errors = validationFields.error.flatten().fieldErrors;
    return {
      success: false,
      oldEmail: rawData.email,
      fields: {
        name: errors.name?.[0],
        email: errors.email?.[0],
        password: errors.password?.[0],
        confirmPassword: errors.confirmPassword?.[0],
      },
    };
  }

  const { name, email, password } = validationFields.data;

  try {
    await auth.api.signUpEmail({
      body: {
        name,
        email,
        password,
      },
      headers: await headers(),
    });
  } catch (error: unknown) {
    return {
      success: false,
      oldEmail: rawData.email,
      error:
        getAuthErrorMessage(error) ?? 'Erro interno ao autenticar. Tente novamente mais tarde.',
    };
  }

  redirect('/');
};

export const loginFormAction = async (
  _prevState: FormLoginType,
  form: FormData
): Promise<FormLoginType> => {
  const rawData = {
    email: getFormString(form, 'email'),
    password: getFormString(form, 'password'),
  };
  const validationFields = loginSchema.safeParse(rawData);

  if (!validationFields.success) {
    const errors = validationFields.error.flatten().fieldErrors;
    return {
      success: false,
      oldEmail: rawData.email,
      fields: {
        email: errors.email?.[0],
        password: errors.password?.[0],
      },
    };
  }

  const { email, password } = validationFields.data;

  let requiresTwoFactor = false;

  try {
    const { headers: responseHeaders, response } = await auth.api.signInEmail({
      returnHeaders: true,
      body: {
        email,
        password,
      },
      headers: await headers(),
    });
    if ('twoFactorRedirect' in response) {
      const cookieHeader = responseHeaders
        .getSetCookie()
        .map((cookie) => cookie.split(';')[0])
        .join('; ');
      await auth.api.sendTwoFactorOTP({
        headers: new Headers({ cookie: cookieHeader }),
      });
      requiresTwoFactor = true;
    }
  } catch (error: unknown) {
    console.log(error);
    return {
      success: false,
      oldEmail: rawData.email,
      error:
        getAuthErrorMessage(error) ?? 'Erro interno ao autenticar. Tente novamente mais tarde.',
    };
  }
  if (requiresTwoFactor) redirect('/two-factor');

  redirect('/');
};
