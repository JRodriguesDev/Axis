type AuthFormType = {
  success: boolean;
  error?: string;
  oldEmail?: string;
};

export type FormLoginType = AuthFormType & {
  fields?: {
    email?: string;
    password?: string;
  };
};

export type FormRegisterType = AuthFormType & {
  fields?: {
    name?: string;
    email?: string;
    password?: string;
    confirmPassword?: string;
  };
};

export type FormResetPasswordType = AuthFormType & {
  fields?: {
    password?: string;
    confirmPassword?: string;
  };
};
