import z from 'zod';

export const changePasswordSchema = z
  .object({
    currentPassword: z.string().min(1, 'Digite sua senha atual!'),
    newPassword: z.string().min(1, 'Digite uma senha!'),
    confirmNewPassword: z.string().min(1, 'Confirme a senha!'),
  })
  .refine(
    values => {
      return values.newPassword === values.confirmNewPassword;
    },
    {
      message: 'As senhas precisam ser iguais!',
      path: ['confirmNewPassword'],
    },
  );

export type ChangePasswordSchemaProps = z.infer<typeof changePasswordSchema>;
