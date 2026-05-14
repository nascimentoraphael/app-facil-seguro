import z from 'zod';

export const addressSchema = z.object({
  zipCode: z.string().min(1, 'CEP é obrigatório'),
  state: z.string().min(1, 'Estado é obrigatório'),
  city: z.string().min(1, 'Cidade é obrigatória'),
  neighborhood: z.string().min(1, 'Bairro é obrigatório'),
  street: z.string().min(1, 'Rua é obrigatória'),
  number: z.string().min(1, 'Número é obrigatório'),
  complement: z.string().optional(),
});

export const createBrokerSchema = z.object({
  image: z.string().min(1, 'Imagem é obrigatório'),
  active: z.boolean(),
  name: z.string().min(1, 'Nome é obrigatório'),
  cnpj: z.string().min(1, 'CNPJ é obrigatório'),
  susep: z.string().optional(),
  phoneNumber: z.string().min(1, 'Telefone é obrigatório'),
  responsibleName: z.string().min(1, 'Responsável é obrigatório'),
  address: addressSchema,
});

export type CreateBrokerSchemaProps = z.infer<typeof createBrokerSchema>;
