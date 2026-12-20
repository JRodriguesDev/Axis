import { APIError } from 'better-auth/api';

const AUTH_ERROR_MESSAGES: Record<string, string> = {
  INVALID_EMAIL_OR_PASSWORD: 'E-mail ou senha incorretos.',
  EMAIL_NOT_VERIFIED: 'Confirme seu e-mail antes de acessar sua conta.',
  TOO_MANY_REQUESTS: 'Muitas tentativas seguidas. Aguarde um momento e tente novamente.',
  UNAUTHORIZED: 'Sua sessão expirou. Faça login novamente.',
  INVALID_PASSWORD: 'Senha atual incorreta.',
  USER_ALREADY_EXISTS: 'Este e-mail já está cadastrado.',
  USER_ALREADY_EXISTS_USE_ANOTHER_EMAIL: 'Este e-mail já está em uso.',
};

export const getAuthErrorMessage = (error: unknown): string | undefined => {
  if (error instanceof APIError) {
    const code = error.body?.code;
    if (code && AUTH_ERROR_MESSAGES[code]) {
      return AUTH_ERROR_MESSAGES[code];
    }

    return 'Erro interno ao autenticar. Tente novamente mais tarde.';
  }

  return undefined;
};
