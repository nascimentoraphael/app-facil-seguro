import { useUser } from '@/data/User';
import { CustomTitle, EmptyListComponent } from '@/presentation/atomic/atoms';
import { InfoLine } from '@/presentation/atomic/molecules';
import { PrivateScreenTemplate } from '@/presentation/atomic/templates';
import { colors } from '@/theme';
import { maskCPF, maskPhone } from '@/utils';
import { useFocusEffect } from 'expo-router';
import { useCallback } from 'react';
import { ActivityIndicator, View } from 'react-native';

export default function ProfileInfo() {
  const {
    getCurrentLoggedUser,
    getCurrentLoggedUserRequestStatus,
    currentLoggedUser,
  } = useUser();

  useFocusEffect(
    useCallback(() => {
      getCurrentLoggedUser();
    }, []),
  );

  if (getCurrentLoggedUserRequestStatus.status === 'pending') {
    return (
      <View style={{ flex: 1 }}>
        <ActivityIndicator size="large" color={colors.primary} />
      </View>
    );
  }

  return (
    <PrivateScreenTemplate title="Dados Pessoais">
      <View style={{ flex: 1, gap: 16 }}>
        <CustomTitle title="Dados Pessoais" />

        {currentLoggedUser ? (
          <>
            <InfoLine title="Nome Completo" content={currentLoggedUser.name} />
            <InfoLine
              title="CPF"
              content={maskCPF(currentLoggedUser.sensitiveUserData.cpf)}
            />
            <InfoLine
              title="E-mail"
              content={currentLoggedUser.sensitiveUserData.email}
            />
            <InfoLine
              title="Telefone"
              content={maskPhone(currentLoggedUser.sensitiveUserData.phoneNumber)}
            />
          </>
        ) : (
          <EmptyListComponent message="Não há dados para exibir" />
        )}
      </View>
    </PrivateScreenTemplate>
  );
}
