import { useUser } from '@/data/User';
import { Button, CustomTitle } from '@/presentation/atomic/atoms';
import { ControlledTextInput } from '@/presentation/atomic/molecules';
import { PrivateScreenTemplate } from '@/presentation/atomic/templates';
import { maskCPF, maskPhone } from '@/utils';
import { zodResolver } from '@hookform/resolvers/zod';
import { useForm } from 'react-hook-form';
import { KeyboardAwareScrollView } from 'react-native-keyboard-controller';
import z from 'zod';

const createClienteSchema = z.object({
  name: z.string().min(1, 'Nome é obrigatório'),
  email: z.string().min(1, 'E-mail é obrigatório').email('E-mail inválido'),
  cpf: z.string().min(1, 'CPF é obrigatório'),
  phone: z.string().min(1, 'Telefone é obrigatório'),
});

type CreateClienteSchemaProps = z.infer<typeof createClienteSchema>;

export default function CreateCliente() {
  const { createCustomer } = useUser();

  const { control, handleSubmit } = useForm<CreateClienteSchemaProps>({
    defaultValues: {
      name: '',
      email: '',
      cpf: '',
      phone: '',
    },
    resolver: zodResolver(createClienteSchema),
  });

  const onSubmit = (data: CreateClienteSchemaProps) => {
    createCustomer({
      ...data,
      cpf: data.cpf.replace(/\D/g, ''),
      phone: data.phone.replace(/\D/g, ''),
    });
  };

  return (
    <PrivateScreenTemplate title="Novo Cliente">
      <KeyboardAwareScrollView
        showsVerticalScrollIndicator={false}
        style={{ flex: 1 }}
        contentContainerStyle={{ gap: 16 }}
      >
        <CustomTitle title="Novo Cliente" />

        <ControlledTextInput control={control} label="Nome *" name="name" />
        <ControlledTextInput
          control={control}
          label="E-mail *"
          name="email"
          keyboardType="email-address"
          autoCapitalize="none"
        />
        <ControlledTextInput
          control={control}
          label="CPF *"
          name="cpf"
          keyboardType="number-pad"
          formatText={maskCPF}
          maxLength={14}
        />
        <ControlledTextInput
          control={control}
          label="Telefone *"
          name="phone"
          keyboardType="number-pad"
          formatText={maskPhone}
          maxLength={15}
        />

        <Button text="Cadastrar" onPress={handleSubmit(onSubmit)} />
      </KeyboardAwareScrollView>
    </PrivateScreenTemplate>
  );
}
