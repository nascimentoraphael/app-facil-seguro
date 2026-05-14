import z from 'zod';

export const createUserSchema = z.object({
  cpf: z.string().min(1, 'CPF é obrigatório'),
  email: z
    .string()
    .min(1, 'E-mail é obrigatório')
    .email('Insira um e-mail válido'),
  name: z.string().min(1, 'Nome é obrigatório'),
  phone: z.string().min(1, 'Telefone é obrigatório'),
});

export type CreateUserSchemaProps = z.infer<typeof createUserSchema>;
