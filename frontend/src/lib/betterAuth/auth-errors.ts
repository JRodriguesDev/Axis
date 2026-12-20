import { APIError } from 'better-auth/api';

const AUTH_ERROR_MESSAGES: Record<string, string> = {
  EMAIL_NOT_VERIFIED: 'Confirme seu e-mail antes de acessar sua conta.',
  OO_MANY_REQUESTS: 'Muitas tentativas seguidas. Aguarde um momento e tente novamente.',
  UNAUTHORIZED: 'Sua sessão expirou. Faça login novamente.',
  INVALID_PASSWORD: 'Senha atual incorreta.',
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
