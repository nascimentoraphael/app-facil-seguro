import { useUser } from '@/data/User';
import { Button, FormError, SectionTitle } from '@/presentation/atomic/atoms';
import { ControlledTextInput, PasswordInput } from '@/presentation/atomic/molecules';
import { AnimatedContainer } from '@/presentation/atomic/templates';
import { maskCPF, maskDate, maskPhone, showToast } from '@/utils';
import { zodResolver } from '@hookform/resolvers/zod';
import { useEffect } from 'react';
import { Controller, useForm } from 'react-hook-form';
import { KeyboardAvoidingView, Platform, ScrollView, StyleSheet, View } from 'react-native';
import z from 'zod';

const schema = z.object({
  name: z.string().min(1, 'Nome é obrigatório'),
  email: z
    .string()
    .min(1, 'E-mail é obrigatório')
    .email('Insira um e-mail válido'),
  birthDate: z
    .string()
    .min(10, 'Data de nascimento é obrigatória')
    .refine((val) => {
      const [day, month, year] = val.split('/').map(Number);
      const date = new Date(year, month - 1, day);
      return (
        date.getFullYear() === year &&
        date.getMonth() === month - 1 &&
        date.getDate() === day
      );
    }, 'Data inválida'),
  cpf: z.string().min(14, 'CPF é obrigatório'),
  phoneNumber: z.string().min(14, 'Telefone é obrigatório'),
  password: z.string().min(6, 'Senha deve ter pelo menos 6 caracteres'),
});

type FormProps = z.infer<typeof schema>;

export default function Cadastro() {
  const { selfRegisterCustomer, selfRegisterCustomerRequestStatus } = useUser();

  const {
    control,
    handleSubmit,
    formState: { errors },
  } = useForm<FormProps>({
    defaultValues: {
      name: '',
      email: '',
      birthDate: '',
      cpf: '',
      phoneNumber: '',
      password: '',
    },
    resolver: zodResolver(schema),
  });

  useEffect(() => {
    if (selfRegisterCustomerRequestStatus.status === 'failed') {
      showToast({
        title: 'Erro',
        subtitle: selfRegisterCustomerRequestStatus.message || 'Não foi possível realizar o cadastro.',
        variant: 'error',
      });
    }
  }, [selfRegisterCustomerRequestStatus.status]);

  const onSubmit = (data: FormProps) => {
    const [day, month, year] = data.birthDate.split('/');
    selfRegisterCustomer({
      name: data.name,
      password: data.password,
      sensitiveUserData: {
        email: data.email,
        birthDate: `${year}-${month}-${day}`,
        cpf: data.cpf.replace(/\D/g, ''),
        phoneNumber: data.phoneNumber.replace(/\D/g, ''),
      },
    });
  };

  const isPending = selfRegisterCustomerRequestStatus.status === 'pending';

  return (
    <AnimatedContainer>
      <SectionTitle title="Cadastro" />
      <KeyboardAvoidingView
        style={{ flex: 1 }}
        behavior={Platform.OS === 'ios' ? 'padding' : undefined}
      >
        <ScrollView
          showsVerticalScrollIndicator={false}
          contentContainerStyle={styles.scrollContent}
        >
          <View style={styles.form}>
            <ControlledTextInput
              control={control}
              label="Nome *"
              name="name"
              autoCapitalize="words"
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
              label="Data de Nascimento *"
              name="birthDate"
              keyboardType="number-pad"
              placeholder="DD/MM/AAAA"
              formatText={maskDate}
              maxLength={10}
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

            <Controller
              control={control}
              name="password"
              render={({ field: { onChange, onBlur, value } }) => (
                <View style={{ gap: 8 }}>
                  <PasswordInput
                    label="Senha *"
                    placeholder="Digite sua senha"
                    value={value}
                    onChangeText={onChange}
                    onBlur={onBlur}
                  />
                  {errors.password?.message && (
                    <FormError errorMessage={errors.password.message} />
                  )}
                </View>
              )}
            />

            <Button
              text="Cadastrar"
              onPress={handleSubmit(onSubmit)}
              disabled={isPending}
              isLoading={isPending}
            />
          </View>
        </ScrollView>
      </KeyboardAvoidingView>
    </AnimatedContainer>
  );
}

const styles = StyleSheet.create({
  scrollContent: {
    paddingTop: 16,
    paddingBottom: 32,
  },
  form: {
    gap: 12,
    width: '100%',
  },
});
