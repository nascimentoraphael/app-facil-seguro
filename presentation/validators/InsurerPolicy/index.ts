import z from 'zod';

export const createInsurerPolicySchema = z.object({
  name: z.string().min(1, 'Nome é obrigatório'),
  insuranceTypeId: z.string().min(1, 'Tipo é obrigatório'),
  deadline: z.string().min(10, 'Data de vencimento é obrigatória'),
  claimPhoneNumber: z.string().min(1, 'Telefone de sinistro é obrigatório'),
  attendantPhoneNumber: z.string().min(1, 'Telefone de atendente é obrigatório'),
  botPhoneNumber: z.string().min(1, 'Telefone do bot é obrigatório'),
  doubtPhoneNumber: z.string().min(1, 'Telefone de dúvidas é obrigatório'),
  insurerId: z.string().min(1, 'Seguradora é obrigatória'),
});

export type CreateInsurerPolicySchemaProps = z.infer<typeof createInsurerPolicySchema>;

export const selfCreateInsurerPolicySchema = z.object({
  name: z.string().min(1, 'Nome é obrigatório'),
  insuranceTypeId: z.string().min(1, 'Tipo é obrigatório'),
  deadline: z.string().min(10, 'Data de vencimento é obrigatória'),
  claimPhoneNumber: z.string().min(1, 'Telefone de sinistro é obrigatório'),
  attendantPhoneNumber: z.string().min(1, 'Telefone de atendente é obrigatório'),
  botPhoneNumber: z.string().min(1, 'Telefone do bot é obrigatório'),
  doubtPhoneNumber: z.string().min(1, 'Telefone de dúvidas é obrigatório'),
});

export type SelfCreateInsurerPolicySchemaProps = z.infer<typeof selfCreateInsurerPolicySchema>;
