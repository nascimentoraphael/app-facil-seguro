import * as z from 'zod';

export const EmailSchema = z.object({
  email: z
    .string()
    .min(1, 'Este campo é obrigatório')
    .email('Digite um e-mail válido')
    .trim()
    .toLowerCase(),
});

export type EmailFormData = z.infer<typeof EmailSchema>;
