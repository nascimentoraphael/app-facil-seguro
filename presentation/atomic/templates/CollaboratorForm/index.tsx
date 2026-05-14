import { useUser } from '@/data/User';
import { Button, CustomTitle } from '@/presentation/atomic/atoms';
import { ControlledTextInput } from '@/presentation/atomic/molecules';
import {
  createUserSchema,
  CreateUserSchemaProps,
} from '@/presentation/validators/User';
import { maskPhone } from '@/utils';
import { formatCpfCnpj } from '@/utils/formatCpfCnpj';
import { zodResolver } from '@hookform/resolvers/zod';
import { FC, useEffect } from 'react';
import { useForm } from 'react-hook-form';
import { View } from 'react-native';
import { KeyboardAwareScrollView } from 'react-native-keyboard-controller';

type CollaboratorFormProps = {
  initialData?: CreateUserSchemaProps;
  onSubmit: (data: CreateUserSchemaProps) => void;
};

export const CollaboratorForm: FC<CollaboratorFormProps> = ({
  onSubmit,
  initialData,
}) => {
  const { control, handleSubmit, setValue } = useForm<CreateUserSchemaProps>({
    defaultValues: {
      name: '',
      cpf: '',
      phone: '',
      email: '',
    },
    resolver: zodResolver(createUserSchema),
  });

  const { userById } = useUser();

  useEffect(() => {
    if (initialData) {
      setValue('name', initialData.name);
      setValue('cpf', initialData.cpf);
      setValue('phone', initialData.phone);
      setValue('email', initialData.email);
    }
  }, [userById]);

  return (
    <KeyboardAwareScrollView
      showsVerticalScrollIndicator={false}
      style={{ flex: 1 }}
      contentContainerStyle={{ gap: 16 }}
    >
      <CustomTitle title="Novo Colaborador" />

      <View style={{ gap: 8 }}>
        <ControlledTextInput control={control} label="Nome *" name="name" />
        <ControlledTextInput
          control={control}
          label="CPF *"
          formatText={formatCpfCnpj}
          name="cpf"
          maxLength={18}
          keyboardType="number-pad"
        />
        <ControlledTextInput control={control} label="E-mail *" name="email" />
        <ControlledTextInput
          control={control}
          label="Telefone *"
          name="phone"
          keyboardType="number-pad"
          formatText={maskPhone}
          maxLength={15}
        />
      </View>

      <Button text="Cadastrar" onPress={handleSubmit(onSubmit)} />
    </KeyboardAwareScrollView>
  );
};
