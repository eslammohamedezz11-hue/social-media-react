import type { UseFormRegisterReturn } from "react-hook-form";

export type PasswordForm = {
  password: string;
  newPassword: string;
  confirmPassword: string;
};

export type ChangePasswordProps = {
  email?: string;
  onTokenChange?: (token: string) => void;
};

export type PasswordResponse = {
  success: boolean;
  data?: { token?: string };
};

export type PasswordInputProps = {
  label: string;
  field: UseFormRegisterReturn;
  error?: string;
  readOnly: boolean;
};
