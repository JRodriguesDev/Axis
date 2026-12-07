'use server';

import { FormRegisterType, FormLoginType } from './types';
import { loginSchema, registerSchema } from '@/schemas/auth.schema';
import { auth } from '@/lib/betterAuth/auth';
import { headers } from 'next/headers';
import { redirect } from 'next/navigation';

export const registerFormAction = async (
  _prevState: FormRegisterType,
  form: FormData
): Promise<FormRegisterType> => {
  const validationFields = registerSchema.safeParse({
    name: form.get('name'),
    email: form.get('email'),
    password: form.get('password'),
    confirmPassword: form.get('confirmPassword'),
  });

  if (!validationFields.success) {
    const errors = validationFields.error.flatten().fieldErrors;
    return {
      success: false,
      oldEmail: String(form.get('email')),
      fields: {
        name: errors.name?.[0],
        email: errors.email?.[0],
        password: errors.password?.[0],
        confirmPassword: errors.confirmPassword?.[0],
      },
    };
  }

  const { name, email, password } = validationFields.data;

  await auth.api.signUpEmail({
    body: {
      name,
      email,
      password,
    },
    headers: await headers(),
  });

  redirect('/');
};

export const loginFormAction = async (
  _prevState: FormLoginType,
  form: FormData
): Promise<FormLoginType> => {
  const validationFields = loginSchema.safeParse({
    email: form.get('email'),
    password: form.get('password'),
  });

  if (!validationFields.success) {
    const errors = validationFields.error.flatten().fieldErrors;
    return {
      success: false,
      oldEmail: String(form.get('email')),
      fields: {
        email: errors.email?.[0],
        password: errors.password?.[0],
      },
    };
  }

  const { email, password } = validationFields.data;

  await auth.api.signInEmail({
    body: {
      email,
      password,
    },
    headers: await headers(),
  });

  redirect('/');
};
