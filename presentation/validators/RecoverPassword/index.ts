import * as z from 'zod';

export const recoverPasswordSchema = z
  .object({
    password: z.string().min(1, 'Digite uma senha!'),
    confirmPassword: z.string().min(1, 'Digite uma senha!'),
  })
  .refine(
    values => {
      return values.password === values.confirmPassword;
    },
    {
      message: 'As senhas precisam ser iguais!',
      path: ['confirmPassword'],
    },
  );

export type RecoverPasswordProps = z.infer<typeof recoverPasswordSchema>;
