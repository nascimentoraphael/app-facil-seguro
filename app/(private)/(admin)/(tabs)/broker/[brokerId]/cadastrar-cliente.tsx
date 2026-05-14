import { useUser } from '@/data/User';
import { Button, CustomTitle } from '@/presentation/atomic/atoms';
import { ControlledTextInput } from '@/presentation/atomic/molecules';
import { PrivateScreenTemplate } from '@/presentation/atomic/templates';
import { maskCPF, maskPhone } from '@/utils';
import { zodResolver } from '@hookform/resolvers/zod';
import { useLocalSearchParams } from 'expo-router';
import { useForm } from 'react-hook-form';
import { KeyboardAwareScrollView } from 'react-native-keyboard-controller';
import z from 'zod';

const maskDate = (value: string) =>
  value
    .replace(/\D/g, '')
    .replace(/(\d{2})(\d)/, '$1/$2')
    .replace(/(\d{2})(\d)/, '$1/$2')
    .slice(0, 10);

const parseDateBR = (date: string): string => {
  const [day, month, year] = date.split('/');
  if (!day || !month || !year || year.length < 4) return date;
  return `${year}-${month}-${day}`;
};

const schema = z.object({
  name: z.string().min(1, 'Nome é obrigatório'),
  birthDate: z
    .string()
    .min(10, 'Data de nascimento inválida')
    .regex(/^\d{2}\/\d{2}\/\d{4}$/, 'Informe no formato DD/MM/AAAA'),
  cpf: z.string().min(14, 'CPF inválido'),
  email: z.string().min(1, 'E-mail é obrigatório').email('E-mail inválido'),
  phone: z.string().min(1, 'Telefone é obrigatório'),
});

type FormProps = z.infer<typeof schema>;

export default function CadastrarCliente() {
  const { brokerId, cpf: cpfParam } = useLocalSearchParams<{
    brokerId: string;
    cpf?: string;
  }>();
  const { createCustomer, createCustomerRequestStatus } = useUser();

  const { control, handleSubmit } = useForm<FormProps>({
    defaultValues: {
      name: '',
      birthDate: '',
      cpf: cpfParam ?? '',
      email: '',
      phone: '',
    },
    resolver: zodResolver(schema),
  });

  const onSubmit = (data: FormProps) => {
    createCustomer({
      name: data.name,
      insuranceBrokerageId: brokerId,
      sensitiveUserData: {
        cpf: data.cpf.replace(/\D/g, ''),
        email: data.email,
        birthDate: parseDateBR(data.birthDate),
        phoneNumber: data.phone.replace(/\D/g, ''),
      },
    });
  };

  return (
    <PrivateScreenTemplate title="Cadastrar Cliente">
      <KeyboardAwareScrollView
        showsVerticalScrollIndicator={false}
        style={{ flex: 1 }}
        contentContainerStyle={{ gap: 16 }}
      >
        <CustomTitle title="Cadastrar Cliente" />

        <ControlledTextInput control={control} label="Nome *" name="name" />

        <ControlledTextInput
          control={control}
          label="Data de Nascimento *"
          name="birthDate"
          keyboardType="number-pad"
          formatText={maskDate}
          maxLength={10}
          placeholder="DD/MM/AAAA"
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
          label="E-mail *"
          name="email"
          keyboardType="email-address"
          autoCapitalize="none"
        />

        <ControlledTextInput
          control={control}
          label="Telefone *"
          name="phone"
          keyboardType="number-pad"
          formatText={maskPhone}
          maxLength={15}
        />

        <Button
          text="Cadastrar"
          onPress={handleSubmit(onSubmit)}
          disabled={createCustomerRequestStatus.status === 'pending'}
        />
      </KeyboardAwareScrollView>
    </PrivateScreenTemplate>
  );
}
