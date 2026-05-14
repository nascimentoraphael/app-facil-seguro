import { useAuth } from '@/data/Auth';
import { CustomTitle, Divider } from '@/presentation/atomic/atoms';
import { ProfileActionButton } from '@/presentation/atomic/molecules';
import { ConfirmModal } from '@/presentation/atomic/organisms';
import { PrivateScreenTemplate } from '@/presentation/atomic/templates';
import { useRouter } from 'expo-router';
import { useState } from 'react';
import { View } from 'react-native';

export default function Profile() {
  const router = useRouter();

  const { signOut } = useAuth();

  const [showModalConfirmDeleteAccount, setShowModalConfirmDeleteAccount] =
    useState<boolean>(false);

  const handleDeleteAccount = () => {
    setShowModalConfirmDeleteAccount(false);
  };

  return (
    <PrivateScreenTemplate title="Perfil">
      <ConfirmModal
        toExclude
        title="Excluir Conta"
        description="Deseja realmente excluir sua conta permanentemente?"
        deniedText="Cancelar"
        confirmText="Excluir"
        isVisible={showModalConfirmDeleteAccount}
        onPressConfirm={handleDeleteAccount}
        onPressDenied={() => setShowModalConfirmDeleteAccount(false)}
      />
      <View style={{ flex: 1, gap: 16 }}>
        <View style={{ gap: 8 }}>
          <CustomTitle title="Meus Dados" />
          <ProfileActionButton
            showArrow
            title="Dados Pessoais"
            subtitle="Acessar meus dados pessoais"
            onPress={() =>
              router.push('/(private)/(collaborator)/(tabs)/(profile)/profile')
            }
          />
        </View>
        <View style={{ gap: 8 }}>
          <CustomTitle title="Outros" />
          <ProfileActionButton
            title="Editar senha"
            subtitle="Redefina sua senha"
            onPress={() =>
              router.push(
                '/(private)/(collaborator)/(tabs)/(profile)/change-password',
              )
            }
          />
          <Divider />
          <ProfileActionButton
            title="Sair"
            onPress={signOut}
            subtitle="Você entrou como usuario"
          />
          <Divider />
          <ProfileActionButton
            title="Excluir conta"
            subtitle="Delete sua conta permanentemente"
            variant="danger"
            onPress={() => setShowModalConfirmDeleteAccount(true)}
          />
        </View>
      </View>
    </PrivateScreenTemplate>
  );
}
