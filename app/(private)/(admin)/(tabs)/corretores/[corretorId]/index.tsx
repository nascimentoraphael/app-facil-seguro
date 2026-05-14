import { useUser } from '@/data/User';
import { CustomTitle, IconButton } from '@/presentation/atomic/atoms';
import { InfoLine } from '@/presentation/atomic/molecules';
import { ConfirmModal } from '@/presentation/atomic/organisms';
import { PrivateScreenTemplate } from '@/presentation/atomic/templates';
import { colors, paddings } from '@/theme';
import { maskCPFPrivate, maskPhone } from '@/utils';
import { useFocusEffect } from '@react-navigation/native';
import { useLocalSearchParams, useRouter } from 'expo-router';
import { useCallback, useState } from 'react';
import { ActivityIndicator, ScrollView, View } from 'react-native';

export default function CorretorDetails() {
  const router = useRouter();
  const { corretorId } = useLocalSearchParams<{ corretorId: string }>();
  const [showDeleteModal, setShowDeleteModal] = useState(false);

  const {
    getInsuranceBrokerById,
    insuranceBrokerById,
    getInsuranceBrokerByIdRequestStatus,
    deleteInsuranceBroker,
  } = useUser();

  useFocusEffect(
    useCallback(() => {
      getInsuranceBrokerById(corretorId!);
    }, [corretorId]),
  );

  if (getInsuranceBrokerByIdRequestStatus.status === 'pending') {
    return (
      <PrivateScreenTemplate title="Corretor">
        <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}>
          <ActivityIndicator size="large" color={colors.primary} />
        </View>
      </PrivateScreenTemplate>
    );
  }

  const corretor = insuranceBrokerById;
  const brokerageNames =
    corretor?.insuranceBrokerages.map(b => b.name).join(', ') ?? '';

  return (
    <PrivateScreenTemplate title="Corretor">
      <ConfirmModal
        confirmText="Excluir"
        deniedText="Cancelar"
        toExclude
        isVisible={showDeleteModal}
        title="Deseja excluir o corretor?"
        description="Ao excluir, os dados do corretor serão removidos do sistema."
        onPressConfirm={() => {
          deleteInsuranceBroker(corretorId!);
          setShowDeleteModal(false);
        }}
        onPressDenied={() => setShowDeleteModal(false)}
      />

      <ScrollView
        showsVerticalScrollIndicator={false}
        style={{ flex: 1 }}
        contentContainerStyle={{ gap: 16, paddingBottom: paddings.lg }}
      >
        <View
          style={{
            flexDirection: 'row',
            justifyContent: 'space-between',
            alignItems: 'center',
          }}
        >
          <CustomTitle title="Detalhes do Corretor" />
          <View style={{ flexDirection: 'row', gap: 8 }}>
            <IconButton
              iconColor={colors.primary}
              iconName="edit"
              onPress={() =>
                router.push(
                  `/(private)/(admin)/(tabs)/corretores/${corretorId}/edit`,
                )
              }
            />
            <IconButton
              iconColor={colors.red[300]}
              iconName="delete"
              onPress={() => setShowDeleteModal(true)}
            />
          </View>
        </View>

        <View style={{ gap: 8 }}>
          <InfoLine title="Nome Completo" content={corretor?.name ?? ''} />
          <InfoLine title="Corretora" content={brokerageNames} />
          <InfoLine
            title="SUSEP"
            content={corretor?.sensitiveUserData.susep ?? '—'}
          />
          <InfoLine
            title="CPF"
            content={
              corretor?.sensitiveUserData.cpf
                ? maskCPFPrivate(corretor.sensitiveUserData.cpf)
                : ''
            }
          />
          <InfoLine
            title="E-mail"
            content={corretor?.sensitiveUserData.email ?? ''}
          />
          <InfoLine
            title="Telefone"
            content={
              corretor?.sensitiveUserData.phoneNumber
                ? maskPhone(corretor.sensitiveUserData.phoneNumber)
                : ''
            }
          />
        </View>
      </ScrollView>
    </PrivateScreenTemplate>
  );
}
