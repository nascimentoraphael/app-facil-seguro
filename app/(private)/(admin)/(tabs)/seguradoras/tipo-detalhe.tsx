import { useInsuranceType } from '@/data/InsuranceType';
import { CustomTitle, IconButton } from '@/presentation/atomic/atoms';
import { InfoLine } from '@/presentation/atomic/molecules';
import { ConfirmModal } from '@/presentation/atomic/organisms';
import ToggleButton from '@/presentation/atomic/organisms/ToggleButton';
import { PrivateScreenTemplate } from '@/presentation/atomic/templates';
import { colors, paddings } from '@/theme';
import { maskPhone } from '@/utils';
import { useFocusEffect } from '@react-navigation/native';
import { useLocalSearchParams, useRouter } from 'expo-router';
import { useCallback, useState } from 'react';
import { ActivityIndicator, ScrollView, StyleSheet, View } from 'react-native';

export default function TipoDetalhe() {
  const router = useRouter();
  const { tipoId } = useLocalSearchParams<{ tipoId: string }>();
  const {
    getInsuranceTypeById,
    getInsuranceTypeByIdRequestStatus,
    insuranceTypeById,
    deleteInsuranceType,
    toggleInsuranceType,
  } = useInsuranceType();
  const [showDeleteModal, setShowDeleteModal] = useState(false);

  useFocusEffect(
    useCallback(() => {
      getInsuranceTypeById(tipoId!);
    }, [tipoId]),
  );

  if (getInsuranceTypeByIdRequestStatus.status === 'pending' || !insuranceTypeById) {
    return (
      <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}>
        <ActivityIndicator size="large" color={colors.primary} />
      </View>
    );
  }

  return (
    <PrivateScreenTemplate title="Tipo de Seguro">
      <ConfirmModal
        confirmText="Excluir"
        deniedText="Cancelar"
        toExclude
        isVisible={showDeleteModal}
        title="Deseja excluir o tipo de seguro?"
        description="Ao excluir, os dados do tipo serão removidos do sistema."
        onPressConfirm={() => {
          deleteInsuranceType(tipoId!);
          setShowDeleteModal(false);
        }}
        onPressDenied={() => setShowDeleteModal(false)}
      />

      <ScrollView
        showsVerticalScrollIndicator={false}
        style={{ flex: 1 }}
        contentContainerStyle={{ gap: 16, paddingBottom: paddings.lg }}
      >
        <View style={styles.titleRow}>
          <CustomTitle title="Detalhes do Tipo de Seguro" />
          <View style={{ flexDirection: 'row', gap: 8 }}>
            <IconButton
              iconColor={colors.primary}
              iconName="edit"
              onPress={() =>
                router.push(
                  `/(private)/(admin)/(tabs)/seguradoras/edit-tipo?tipoId=${tipoId}`,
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

        <View style={styles.statusRow}>
          <ToggleButton
            value={insuranceTypeById.active}
            onChange={() => toggleInsuranceType(tipoId!)}
          />
        </View>

        <View style={{ gap: 8 }}>
          <InfoLine title="Nome" content={insuranceTypeById.name} />
          <InfoLine title="Link para o site" content={insuranceTypeById.siteUri ?? '-'} />
          <InfoLine
            title="Link condições gerais"
            content={insuranceTypeById.generalConditionsUri ?? '-'}
          />
          <InfoLine
            title="Contato de Sinistro"
            content={
              insuranceTypeById.claimPhoneNumber
                ? maskPhone(insuranceTypeById.claimPhoneNumber)
                : '-'
            }
          />
          <InfoLine
            title="Contato com Atendente"
            content={
              insuranceTypeById.attendantPhoneNumber
                ? maskPhone(insuranceTypeById.attendantPhoneNumber)
                : '-'
            }
          />
          <InfoLine
            title="Atendimento Automático"
            content={
              insuranceTypeById.botPhoneNumber
                ? maskPhone(insuranceTypeById.botPhoneNumber)
                : '-'
            }
          />
          <InfoLine
            title="Contato de Dúvidas"
            content={
              insuranceTypeById.doubtPhoneNumber
                ? maskPhone(insuranceTypeById.doubtPhoneNumber)
                : '-'
            }
          />
        </View>
      </ScrollView>
    </PrivateScreenTemplate>
  );
}

const styles = StyleSheet.create({
  titleRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  statusRow: {
    flexDirection: 'row',
  },
});
