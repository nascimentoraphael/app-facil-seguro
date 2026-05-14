import { useUser } from '@/data/User';
import { CustomText, CustomTitle } from '@/presentation/atomic/atoms';
import { InfoLine } from '@/presentation/atomic/molecules';
import { ConfirmModal } from '@/presentation/atomic/organisms';
import { PrivateScreenTemplate } from '@/presentation/atomic/templates';
import { colors, paddings } from '@/theme';
import { maskPhone } from '@/utils';
import { maskCPFPrivate } from '@/utils/formatCPF';
import { MaterialIcons } from '@expo/vector-icons';
import { useFocusEffect, useLocalSearchParams, useRouter } from 'expo-router';
import { useCallback, useState } from 'react';
import {
  ActivityIndicator,
  ScrollView,
  StyleSheet,
  TouchableOpacity,
  View,
} from 'react-native';

const formatDate = (dateStr?: string) => {
  if (!dateStr) return '-';
  try {
    const [year, month, day] = dateStr.split('T')[0].split('-').map(Number);
    const d = new Date(year, month - 1, day);
    return `${String(d.getDate()).padStart(2, '0')}/${String(d.getMonth() + 1).padStart(2, '0')}/${d.getFullYear()}`;
  } catch {
    return '-';
  }
};

export default function ClienteDetalhe() {
  const { brokerId, clienteId } = useLocalSearchParams<{
    brokerId: string;
    clienteId: string;
  }>();
  const { getCustomerById, getCustomerByIdRequestStatus, customerById, unlinkCustomerFromBrokerage } = useUser();
  const router = useRouter();
  const [showUnlinkModal, setShowUnlinkModal] = useState(false);
  const [unlinking, setUnlinking] = useState(false);

  const handleUnlink = async () => {
    if (!clienteId || !brokerId) return;
    setUnlinking(true);
    const success = await unlinkCustomerFromBrokerage(clienteId, brokerId);
    setUnlinking(false);
    setShowUnlinkModal(false);
    if (success) router.back();
  };

  useFocusEffect(
    useCallback(() => {
      getCustomerById(clienteId!);
    }, [clienteId]),
  );

  if (getCustomerByIdRequestStatus.status === 'pending' || !customerById) {
    return (
      <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}>
        <ActivityIndicator size="large" color={colors.primary} />
      </View>
    );
  }

  const sensitive = customerById.sensitiveUserData;

  return (
    <PrivateScreenTemplate title="Cliente">
      <ConfirmModal
        isVisible={showUnlinkModal}
        title="Desvincular cliente"
        description="Tem certeza que deseja desvincular este cliente da corretora?"
        confirmText="Desvincular"
        deniedText="Cancelar"
        isLoading={unlinking}
        onPressConfirm={handleUnlink}
        onPressDenied={() => setShowUnlinkModal(false)}
      />

      <ScrollView
        showsVerticalScrollIndicator={false}
        style={{ flex: 1 }}
        contentContainerStyle={{ gap: 16, paddingBottom: paddings.lg }}
      >
        <View style={styles.titleRow}>
          <CustomTitle title="Detalhes do Cliente" />
          <TouchableOpacity
            style={styles.unlinkBtn}
            activeOpacity={0.7}
            onPress={() => setShowUnlinkModal(true)}
          >
            <MaterialIcons name="lock-open" size={20} color={colors.gray[500]} />
          </TouchableOpacity>
        </View>

        <TouchableOpacity
          style={styles.navButton}
          activeOpacity={0.7}
          onPress={() =>
            router.push(
              `/(private)/(admin)/(tabs)/broker/${brokerId}/cliente/apolices?clienteId=${clienteId}`,
            )
          }
        >
          <View style={styles.navButtonLeft}>
            <MaterialIcons size={24} color={colors.gray[700]} name="description" />
            <CustomText fontType="PoppinsSemiBold" style={styles.navButtonText}>
              Listagem de Apólices
            </CustomText>
          </View>
          <MaterialIcons size={24} color={colors.gray[300]} name="chevron-right" />
        </TouchableOpacity>

        <View style={{ gap: 8 }}>
          <InfoLine title="Nome" content={customerById.name} />
          <InfoLine
            title="Data de Ingresso"
            content={formatDate(customerById.createdAt)}
          />
          <InfoLine
            title="Data de Nascimento"
            content={formatDate(sensitive?.birthDate)}
          />
          <InfoLine
            title="CPF"
            content={sensitive?.cpf ? maskCPFPrivate(sensitive.cpf) : '-'}
          />
          <InfoLine title="E-mail" content={sensitive?.email ?? '-'} />
          <InfoLine
            title="Telefone"
            content={sensitive?.phoneNumber ? maskPhone(sensitive.phoneNumber) : '-'}
          />
        </View>
      </ScrollView>
    </PrivateScreenTemplate>
  );
}

const styles = StyleSheet.create({
  titleRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  unlinkBtn: {
    width: 36,
    height: 36,
    borderRadius: 8,
    backgroundColor: colors.gray[100],
    alignItems: 'center',
    justifyContent: 'center',
  },
  navButton: {
    padding: 16,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: colors.gray[200],
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  navButtonLeft: {
    flexDirection: 'row',
    gap: 16,
    alignItems: 'center',
  },
  navButtonText: {
    color: colors.gray[700],
  },
});
