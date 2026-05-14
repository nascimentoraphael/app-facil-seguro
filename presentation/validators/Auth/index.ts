import * as z from 'zod';

export const authSchema = z.object({
  email: z
    .string()
    .min(1, 'Este campo é obrigatório')
    .email('Digite um e-mail válido')
    .trim()
    .toLowerCase(),
  password: z.string().min(1, 'Digite uma senha!'),
});

export type AuthSchemaProps = z.infer<typeof authSchema>;
