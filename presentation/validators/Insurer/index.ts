import z from 'zod';

export const createInsurerSchema = z.object({
  image: z.string().optional(),
  name: z.string().min(1, 'Nome é obrigatório'),
  cnpj: z.string().min(1, 'CNPJ é obrigatório'),
  siteUri: z.string().min(1, 'Link para o site é obrigatório'),
  generalConditionsUri: z.string().min(1, 'Link condições gerais é obrigatório'),
  phoneNumber: z.string().min(1, 'Telefone é obrigatório'),
  insuranceBrokerageId: z.string().min(1, 'Corretora é obrigatória'),
});

export type CreateInsurerSchemaProps = z.infer<typeof createInsurerSchema>;

export const updateInsurerSchema = z.object({
  image: z.string().optional(),
  name: z.string().min(1, 'Nome é obrigatório'),
  cnpj: z.string().min(1, 'CNPJ é obrigatório'),
  siteUri: z.string().min(1, 'Link para o site é obrigatório'),
  generalConditionsUri: z.string().optional(),
  phoneNumber: z.string().min(1, 'Telefone é obrigatório'),
  active: z.boolean(),
});

export type UpdateInsurerSchemaProps = z.infer<typeof updateInsurerSchema>;
