import { usePassword } from '@/data/Password';
import {
  RecoverPasswordProps,
  recoverPasswordSchema,
} from '@/presentation/validators';
import { colors, fontSizes, paddings } from '@/theme';
import { zodResolver } from '@hookform/resolvers/zod';
import { router } from 'expo-router';
import { FC, useState } from 'react';
import { Controller, useForm } from 'react-hook-form';
import { StyleSheet, View } from 'react-native';
import { Button, CustomText, FormError, SectionTitle } from '../../atoms';
import { PasswordInput } from '../../molecules';
import { BaseModal } from '../../organisms';
import { AnimatedContainer } from '../AnimatedContainer';

interface NewPasswordTemplateProps {
  type: 'firstAccess' | 'forgotPassword';
}

export const NewPasswordTemplate: FC<NewPasswordTemplateProps> = ({ type }) => {
  const { recoverPassword, recoverPasswordRequestStatus, code, email } =
    usePassword();

  const {
    control,
    handleSubmit,
    formState: { errors },
  } = useForm<RecoverPasswordProps>({
    values: {
      password: '',
      confirmPassword: '',
    },
    resolver: zodResolver(recoverPasswordSchema),
  });

  const [finishModalIsVisible, setFinishModalIsVisible] = useState(false);

  const pending = recoverPasswordRequestStatus.status === 'pending';

  const onSubmit = async (data: RecoverPasswordProps) => {
    await recoverPassword({
      code: code,
      email: email,
      password: data.password,
    });

    setFinishModalIsVisible(true);
  };

  return (
    <AnimatedContainer>
      <View>
        <BaseModal visible={finishModalIsVisible}>
          <View style={styles.modal}>
            <CustomText fontType="PoppinsMedium" style={styles.modalTitle}>
              Sua senha foi definida
            </CustomText>
            <CustomText
              fontType="PoppinsMedium"
              style={styles.modalDescription}
            >
              Seu acesso foi liberado, faça o login com sua nova senha
            </CustomText>
            <Button text="Continuar" onPress={() => router.push('/(public)')} />
          </View>
        </BaseModal>
      </View>
      <View style={styles.header}>
        <SectionTitle canGoBack title="Definir nova senha" />
        <View style={{ alignItems: 'center', justifyContent: 'center' }}>
          <CustomText style={styles.info} fontType="PoppinsRegular">
            Quase pronto, digite sua nova senha
          </CustomText>
        </View>
      </View>
      <View style={styles.container}>
        <View style={{ gap: 8 }}>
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
          {errors.password?.message && (
            <FormError errorMessage={errors.password.message} />
          )}
        </View>
        <View style={{ gap: 8 }}>
          <Controller
            control={control}
            name="confirmPassword"
            render={({ field: { onChange, onBlur, value } }) => (
              <PasswordInput
                placeholder="Confirme sua senha"
                label="Confirme sua senha*"
                value={value}
                onChangeText={onChange}
                onBlur={onBlur}
              />
            )}
          />
          {errors.confirmPassword?.message && (
            <FormError errorMessage={errors.confirmPassword.message} />
          )}
        </View>
        <Button
          disabled={pending}
          isLoading={pending}
          text="Definir Senha"
          onPress={handleSubmit(onSubmit)}
        />
      </View>
    </AnimatedContainer>
  );
};

const styles = StyleSheet.create({
  container: {
    paddingTop: paddings.xxl,
    flex: 1,
    width: '100%',
    justifyContent: 'flex-start',
    alignItems: 'center',
    gap: 16,
  },
  header: {
    width: '100%',
    alignItems: 'center',
    gap: 32,
    justifyContent: 'center',
  },
  info: {
    color: colors.gray[500],
    fontSize: fontSizes.large,
  },
  modal: {
    alignItems: 'center',
    justifyContent: 'center',
    gap: 16,
  },
  modalTitle: {
    fontSize: fontSizes.xxlarge,
    color: colors.primary,
  },
  modalDescription: {
    fontSize: fontSizes.xlarge,
    textAlign: 'center',
  },
});
