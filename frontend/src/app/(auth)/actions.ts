'use server';

import { FormRegisterType, FormLoginType } from './types';
import { loginSchema, registerSchema } from '@/schemas/auth.schema';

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

  await new Promise((r) => setTimeout(r, 1500));
  console.log(validationFields.data);

  return { success: true };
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

  await new Promise((r) => setTimeout(r, 1500));
  console.log(validationFields.data);

  return { success: true };
};
