import { usePassword } from '@/data/Password';
import { colors, fontSizes, paddings } from '@/theme';
import { router } from 'expo-router';
import { FC, useState } from 'react';
import { StyleSheet, TouchableOpacity, View } from 'react-native';
import { Button, CustomText, FormError, SectionTitle } from '../../atoms';
import { CodeInput } from '../../organisms';
import { AnimatedContainer } from '../AnimatedContainer';

interface ValidateCodeTemplateProps {
  type: 'firstAccess' | 'forgotPassword';
}

export const ValidateCodeTemplate: FC<ValidateCodeTemplateProps> = ({
  type,
}) => {
  const {
    email,
    validateCode,
    requireCode,
    requireCodeRequestStatus,
    validateCodeRequestStatus,
  } = usePassword();

  const [inputCode, setInputCode] = useState('');
  const [error, setError] = useState('');

  const pending =
    requireCodeRequestStatus.status === 'pending' ||
    validateCodeRequestStatus.status === 'pending';

  const handleSubmit = async () => {
    if (inputCode.length !== 6) {
      setError('O código deve conter 6 dígitos.');
      return;
    }

    setError('');

    await validateCode({
      code: inputCode,
      email: email,
    });

    if (validateCodeRequestStatus.status !== 'failed') {
      if (type === 'firstAccess') {
        router.push('/(public)/(first-access)/new-password');
      } else {
        router.push('/(public)/new-password');
      }
    }
  };

  const title = type === 'firstAccess' ? 'Primeiro acesso' : 'Resetar senha';

  return (
    <AnimatedContainer>
      <View style={styles.header}>
        <SectionTitle canGoBack title={title} />
        <View style={{ alignItems: 'center', justifyContent: 'center' }}>
          <CustomText style={styles.info} fontType="PoppinsRegular">
            Enviamos um código para
          </CustomText>
          <CustomText
            style={[styles.info, { color: colors.black }]}
            fontType="PoppinsRegular"
          >
            {email}
          </CustomText>
        </View>
      </View>

      <View style={styles.container}>
        <CodeInput
          length={6}
          value={inputCode}
          onChangeCode={value => {
            setInputCode(value);
            if (error) setError('');
          }}
        />

        {error ? <FormError errorMessage={error} /> : null}

        <Button
          disabled={pending}
          isLoading={pending}
          text="Continuar"
          onPress={handleSubmit}
        />

        <View style={{ flexDirection: 'row', gap: 4 }}>
          <CustomText style={styles.info} fontType="PoppinsRegular">
            Não recebeu o e-mail?
          </CustomText>
          <TouchableOpacity
            activeOpacity={0.7}
            onPress={() => requireCode({ email: email })}
          >
            <CustomText
              style={{ color: colors.primary }}
              fontType="PoppinsRegular"
            >
              Clique para enviar
            </CustomText>
          </TouchableOpacity>
        </View>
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
    gap: 32,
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
