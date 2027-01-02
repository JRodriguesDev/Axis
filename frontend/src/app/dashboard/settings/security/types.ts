import {BaseFormType} from '@/common/types/form'

export type PasswordFormType = BaseFormType & {
  fields?: {
    currentPassword?: string;
    newPassword?: string;
    confirmNewPassword?: string;
  };
};
