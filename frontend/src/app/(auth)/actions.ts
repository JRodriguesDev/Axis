'use server';

import { FormRegisterType, FormLoginType } from './types';

export const registerFormAction = async (
  _prevState: FormRegisterType,
  form: FormData
): Promise<FormRegisterType> => {
  console.log(form.get('name'));
  console.log(form.get('email'));
  console.log(form.get('password'));
  console.log(form.get('confirmPassword'));
  await new Promise((r) => setTimeout(r, 1500));

  return {
    success: true,
    error: 'error encontrado',
    oldEmail: String(form.get('email')),
    fields: {
      name: 'nome ruim',
      email: 'email chato',
      password: 'senha grande',
    },
  };
};

export const loginFormAction = async (
  _prevState: FormLoginType,
  form: FormData
): Promise<FormLoginType> => {
  console.log(form.get('email'));
  console.log(form.get('password'));
  await new Promise((r) => setTimeout(r, 1500));

  return {
    success: false,
    error: 'error encontrado',
    oldEmail: String(form.get('email')),
    fields: {
      email: 'email chato',
      password: 'senha grande',
    },
  };
};
