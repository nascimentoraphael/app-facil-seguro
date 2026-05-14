import { usePassword } from '@/data/Password';
import { EmailSchema } from '@/presentation/validators/Email';
import { colors, fontSizes, paddings } from '@/theme';
import { zodResolver } from '@hookform/resolvers/zod';
import { router } from 'expo-router';
import { FC } from 'react';
import { useForm } from 'react-hook-form';
import { StyleSheet, View } from 'react-native';
import { Button, CustomText, SectionTitle } from '../../atoms';
import { ControlledTextInput } from '../../molecules';
import { AnimatedContainer } from '../AnimatedContainer';

interface PasswordEmailTemplate {
  type: 'firstAccess' | 'forgotPassword';
}

export const PasswordEmailTemplate: FC<PasswordEmailTemplate> = ({ type }) => {
  const { requireCode, requireCodeRequestStatus } = usePassword();

  const {
    control,
    handleSubmit,
    formState: { errors },
  } = useForm({
    defaultValues: {
      email: '',
    },
    resolver: zodResolver(EmailSchema),
  });

  const title =
    type === 'firstAccess' ? 'Primeiro acesso' : 'Esqueceu sua senha?';

  const onSubmit = async (data: any) => {
    await requireCode({
      email: data.email,
    });

    if (requireCodeRequestStatus.status !== 'failed') {
      if (type === 'firstAccess') {
        router.push('/(public)/(first-access)/validate-code');
      } else {
        router.push('/(public)/validate-code');
      }
    }
  };

  return (
    <AnimatedContainer>
      <View style={styles.header}>
        <SectionTitle title={title} />
        <CustomText style={styles.info} fontType="PoppinsRegular">
          Enviaremos as instruções por e-mail
        </CustomText>
      </View>
      <View style={styles.container}>
        <ControlledTextInput control={control} label="E-mail*" name="email" />
        <Button
          disabled={requireCodeRequestStatus.status === 'pending'}
          isLoading={requireCodeRequestStatus.status === 'pending'}
          onPress={handleSubmit(onSubmit)}
          text="Enviar E-mail"
        />
      </View>
    </AnimatedContainer>
  );
};

const styles = StyleSheet.create({
  wrapper: {
    flex: 1,
    backgroundColor: colors.white,
  },
  container: {
    flex: 1,
    justifyContent: 'flex-start',
    alignItems: 'flex-start',
    gap: 32,
    width: '100%',
    paddingTop: paddings.xxl,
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
});
