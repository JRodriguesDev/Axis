export type PasswordFormType = {
  success: boolean;
  error?: string;
  fields?: {
    currentPassword?: string;
    newPassword?: string;
    confirmNewPassword?: string;
  };
};

export type TwoFactorFormType = Pick<PasswordFormType, 'success' | 'error'>;
