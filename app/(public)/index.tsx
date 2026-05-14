import { useAuth } from '@/data/Auth';
import { Button, FormError, SectionTitle } from '@/presentation/atomic/atoms';
import {
  ControlledTextInput,
  PasswordInput,
} from '@/presentation/atomic/molecules';
import { AnimatedContainer } from '@/presentation/atomic/templates';
import { authSchema } from '@/presentation/validators';
import { colors, fontSizes } from '@/theme';
import { zodResolver } from '@hookform/resolvers/zod';
import { Link, router } from 'expo-router';
import { Controller, useForm } from 'react-hook-form';
import { ScrollView, StyleSheet, TouchableOpacity, View } from 'react-native';
import { CustomText } from '@/presentation/atomic/atoms';

export default function Index() {
  const { signIn, requestStatus } = useAuth();

  const {
    control,
    handleSubmit,
    formState: { errors },
  } = useForm({
    defaultValues: {
      email: 'admin@gmail.com',
      password: 'string',
    },
    resolver: zodResolver(authSchema),
  });

  const onSubmit = (data: any) =>
    signIn({
      email: data.email,
      password: data.password,
    });

  return (
    <AnimatedContainer>
      <ScrollView
        showsVerticalScrollIndicator={false}
        keyboardShouldPersistTaps="handled"
        contentContainerStyle={styles.scrollContent}
      >
        <SectionTitle canGoBack={false} title="Login" />
        <View style={styles.container}>
          <View style={styles.formContainer}>
            <ControlledTextInput control={control} label="E-mail*" name="email" />

            <Controller
              control={control}
              name="password"
              render={({ field: { onChange, onBlur, value } }) => (
                <PasswordInput
                  placeholder="Digite sua senha"
                  label="Senha*"
                  value={value}
                  onChangeText={onChange}
                  onBlur={onBlur}
                />
              )}
            />
          </View>

          {errors?.password?.message && (
            <FormError errorMessage={errors?.password?.message} />
          )}

          <View style={{ width: '100%', alignItems: 'flex-end' }}>
            <Link href="/(public)/forgot-password" style={styles.forgotPassword}>
              Esqueci minha senha
            </Link>
          </View>

          <View style={styles.formContainer}>
            <Button onPress={handleSubmit(onSubmit)} text="Fazer login" />
            <Button
              onPress={() =>
                router.navigate('/(public)/(first-access)/request-password')
              }
              text="Primeiro acesso"
              variant="outlined"
            />
            <TouchableOpacity
              activeOpacity={0.7}
              onPress={() => router.navigate('/(public)/cadastro')}
              style={styles.registerButton}
            >
              <CustomText fontType="PoppinsMedium" style={styles.registerText}>
                Cadastre-se
              </CustomText>
            </TouchableOpacity>
          </View>
        </View>
      </ScrollView>
    </AnimatedContainer>
  );
}

const styles = StyleSheet.create({
  scrollContent: {
    flexGrow: 1,
    paddingBottom: 24,
  },
  container: {
    paddingTop: 24,
    gap: 16,
  },
  formContainer: {
    gap: 8,
    width: '100%',
  },
  forgotPassword: {
    fontSize: fontSizes.xlarge,
    color: colors.primary,
  },
  registerButton: {
    alignItems: 'center',
    paddingVertical: 8,
  },
  registerText: {
    fontSize: fontSizes.xlarge,
    color: colors.primary,
  },
});
