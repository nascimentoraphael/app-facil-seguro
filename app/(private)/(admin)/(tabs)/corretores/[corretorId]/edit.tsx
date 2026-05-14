import { useBroker } from '@/data/Broker';
import { useUser } from '@/data/User';
import { Button, CustomTitle } from '@/presentation/atomic/atoms';
import {
  ControlledSelectInput,
  ControlledTextInput,
  SelectOption,
} from '@/presentation/atomic/molecules';
import { PrivateScreenTemplate } from '@/presentation/atomic/templates';
import { maskCPF, maskPhone } from '@/utils';
import { zodResolver } from '@hookform/resolvers/zod';
import { useLocalSearchParams } from 'expo-router';
import { useEffect, useState } from 'react';
import { useForm } from 'react-hook-form';
import { KeyboardAwareScrollView } from 'react-native-keyboard-controller';
import z from 'zod';

const maskDate = (value: string): string =>
  value
    .replace(/\D/g, '')
    .replace(/(\d{2})(\d)/, '$1/$2')
    .replace(/(\d{2})(\d)/, '$1/$2')
    .slice(0, 10);

const toApiDate = (displayDate: string): string => {
  const [day, month, year] = displayDate.split('/');
  return `${year}-${month}-${day}`;
};

const fromApiDate = (apiDate: string): string => {
  const [year, month, day] = apiDate.split('-');
  return `${day}/${month}/${year}`;
};

const editCorretorSchema = z.object({
  name: z.string().min(1, 'Nome é obrigatório'),
  insuranceBrokerageId: z.string().min(1, 'Selecione uma corretora'),
  email: z.string().min(1, 'E-mail é obrigatório').email('E-mail inválido'),
  cpf: z.string().min(1, 'CPF é obrigatório'),
  phoneNumber: z.string().min(1, 'Telefone é obrigatório'),
  birthDate: z.string().min(10, 'Data de nascimento é obrigatória'),
  susep: z.string().optional(),
});

type EditCorretorSchemaProps = z.infer<typeof editCorretorSchema>;

export default function EditCorretor() {
  const { corretorId } = useLocalSearchParams<{ corretorId: string }>();
  const { updateInsuranceBroker, insuranceBrokerById } = useUser();
  const { getBrokers } = useBroker();
  const [brokerOptions, setBrokerOptions] = useState<SelectOption[]>([]);

  const corretor = insuranceBrokerById;

  const { control, handleSubmit, reset } = useForm<EditCorretorSchemaProps>({
    defaultValues: {
      name: '',
      insuranceBrokerageId: '',
      email: '',
      cpf: '',
      phoneNumber: '',
      birthDate: '',
      susep: '',
    },
    resolver: zodResolver(editCorretorSchema),
  });

  useEffect(() => {
    getBrokers({ page: 0, limit: 100, active: true }).then(res =>
      setBrokerOptions(
        res.content.map(b => ({ value: b.id, label: b.name })),
      ),
    );
  }, []);

  useEffect(() => {
    if (!corretor) return;
    reset({
      name: corretor.name,
      insuranceBrokerageId: corretor.insuranceBrokerages[0]?.id ?? '',
      email: corretor.sensitiveUserData.email,
      cpf: maskCPF(corretor.sensitiveUserData.cpf),
      phoneNumber: maskPhone(corretor.sensitiveUserData.phoneNumber),
      birthDate: fromApiDate(corretor.sensitiveUserData.birthDate),
      susep: corretor.sensitiveUserData.susep ?? '',
    });
  }, [corretor]);

  const onSubmit = (data: EditCorretorSchemaProps) => {
    updateInsuranceBroker(corretorId!, {
      name: data.name,
      insuranceBrokerageIds: [data.insuranceBrokerageId],
      sensitiveUserData: {
        birthDate: toApiDate(data.birthDate),
        cpf: data.cpf.replace(/\D/g, ''),
        email: data.email,
        phoneNumber: data.phoneNumber.replace(/\D/g, ''),
        susep: data.susep || undefined,
      },
    });
  };

  return (
    <PrivateScreenTemplate title="Editar Corretor">
      <KeyboardAwareScrollView
        showsVerticalScrollIndicator={false}
        style={{ flex: 1 }}
        contentContainerStyle={{ gap: 16 }}
      >
        <CustomTitle title="Editar Corretor" />

        <ControlledTextInput control={control} label="Nome Completo *" name="name" />

        <ControlledSelectInput
          control={control}
          name="insuranceBrokerageId"
          label="Corretora *"
          options={brokerOptions}
          placeholder="Selecione uma corretora"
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
          label="CPF *"
          name="cpf"
          keyboardType="number-pad"
          formatText={maskCPF}
          maxLength={14}
        />
        <ControlledTextInput
          control={control}
          label="Telefone *"
          name="phoneNumber"
          keyboardType="number-pad"
          formatText={maskPhone}
          maxLength={15}
        />
        <ControlledTextInput
          control={control}
          label="Data de Nascimento * (DD/MM/AAAA)"
          name="birthDate"
          keyboardType="number-pad"
          formatText={maskDate}
          maxLength={10}
        />
        <ControlledTextInput
          control={control}
          label="SUSEP"
          name="susep"
        />

        <Button text="Salvar" onPress={handleSubmit(onSubmit)} />
      </KeyboardAwareScrollView>
    </PrivateScreenTemplate>
  );
}
