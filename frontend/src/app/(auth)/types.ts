import {BaseFormType} from '@/common/types/form'

export type FormLoginType = BaseFormType & {
  fields?: {
    email?: string;
    password?: string;
  };
};

export type FormRegisterType = BaseFormType & {
  fields?: {
    name?: string;
    email?: string;
    password?: string;
    confirmPassword?: string;
  };
};

export type FormResetPasswordType = BaseFormType & {
  fields?: {
    password?: string;
    confirmPassword?: string;
  };
};
