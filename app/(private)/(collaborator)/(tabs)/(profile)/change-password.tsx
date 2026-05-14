import { usePassword } from '@/data/Password';
import { Button, CustomTitle } from '@/presentation/atomic/atoms';
import { ControlledTextInput } from '@/presentation/atomic/molecules';
import { ConfirmModal } from '@/presentation/atomic/organisms';
import { PrivateScreenTemplate } from '@/presentation/atomic/templates';
import {
  changePasswordSchema,
  ChangePasswordSchemaProps,
} from '@/presentation/validators';
import { zodResolver } from '@hookform/resolvers/zod';
import { useEffect, useState } from 'react';
import { useForm } from 'react-hook-form';
import { View } from 'react-native';
import { KeyboardAwareScrollView } from 'react-native-keyboard-controller';

export default function ChangePassword() {
  const { changePassword, changePasswordRequestStatus } = usePassword();

  const [showChangePasswordModal, setShowChangePasswordModal] =
    useState<boolean>(false);

  const [showChangedPasswordModal, setShowChangedPasswordModal] =
    useState<boolean>(false);

  const { control, handleSubmit, getValues } =
    useForm<ChangePasswordSchemaProps>({
      defaultValues: {
        confirmNewPassword: '',
        currentPassword: '',
        newPassword: '',
      },
      resolver: zodResolver(changePasswordSchema),
    });

  const onSubmit = (data: ChangePasswordSchemaProps) => {
    setShowChangePasswordModal(true);
  };

  const handleChangePassword = () => {
    changePassword(getValues('currentPassword'), getValues('newPassword'));
  };

  useEffect(() => {
    if (changePasswordRequestStatus.status === 'succeeded') {
      setShowChangePasswordModal(false);
    }
  }, [changePasswordRequestStatus]);

  return (
    <PrivateScreenTemplate title="Editar Senha">
      <ConfirmModal
        confirmText="Redefinir"
        title="Redefinir Senha"
        description="Deseja realmente redefinir sua senha?"
        deniedText="Cancelar"
        isVisible={showChangePasswordModal}
        onPressConfirm={() => {
          handleChangePassword();
        }}
        onPressDenied={() => setShowChangePasswordModal(false)}
      />
      <ConfirmModal
        confirmText="Fechar"
        isVisible={showChangedPasswordModal}
        onPressConfirm={() => setShowChangedPasswordModal(false)}
        title="Sua senha foi redefinida"
        description="Sua senha foi redefinida com sucesso, clique no botão abaixo para continuar"
      />
      <KeyboardAwareScrollView
        contentContainerStyle={{
          flex: 1,
          gap: 16,
        }}
      >
        <CustomTitle title="Editar Senha" />
        <View
          style={{
            flexGrow: 1,
            gap: 16,
          }}
        >
          <ControlledTextInput
            control={control}
            label="Senha Atual *"
            name="currentPassword"
            secureTextEntry
          />
          <ControlledTextInput
            control={control}
            label="Nova Senha *"
            name="newPassword"
            secureTextEntry
          />
          <ControlledTextInput
            control={control}
            label="Confirme sua senha *"
            name="confirmNewPassword"
            secureTextEntry
          />
        </View>
        <Button text="Redefinir Senha" onPress={handleSubmit(onSubmit)} />
      </KeyboardAwareScrollView>
    </PrivateScreenTemplate>
  );
}
