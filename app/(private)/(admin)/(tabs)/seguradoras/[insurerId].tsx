import { useInsurer } from '@/data/Insurer';
import { CustomText, CustomTitle, IconButton } from '@/presentation/atomic/atoms';
import { InfoLine } from '@/presentation/atomic/molecules';
import { ConfirmModal } from '@/presentation/atomic/organisms';
import ToggleButton from '@/presentation/atomic/organisms/ToggleButton';
import { PrivateScreenTemplate } from '@/presentation/atomic/templates';
import { colors, paddings } from '@/theme';
import { formatCpfCnpj } from '@/utils/formatCpfCnpj';
import { maskPhone } from '@/utils';
import { MaterialIcons } from '@expo/vector-icons';
import { useFocusEffect } from '@react-navigation/native';
import { useLocalSearchParams, useRouter } from 'expo-router';
import { useCallback, useState } from 'react';
import {
  ActivityIndicator,
  Image,
  ScrollView,
  StyleSheet,
  TouchableOpacity,
  View,
} from 'react-native';

const resolveImageUri = (image: unknown): string | undefined => {
  if (!image) return undefined;
  if (typeof image === 'string') return image || undefined;
  if (typeof image === 'object') {
    const obj = image as Record<string, unknown>;
    if (typeof obj.relativePath === 'string' && obj.relativePath) {
      return `${process.env.EXPO_PUBLIC_API_URL}/images/${obj.relativePath}`;
    }
  }
  return undefined;
};

export default function InsurerDetail() {
  const router = useRouter();
  const { insurerId } = useLocalSearchParams<{ insurerId: string }>();
  const { getInsurerById, getInsurerByIdRequestStatus, insurerById, deleteInsurer } = useInsurer();
  const [showDeleteModal, setShowDeleteModal] = useState(false);

  useFocusEffect(
    useCallback(() => {
      getInsurerById(insurerId!);
    }, [insurerId]),
  );

  if (getInsurerByIdRequestStatus.status === 'pending' || !insurerById) {
    return (
      <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}>
        <ActivityIndicator size="large" color={colors.primary} />
      </View>
    );
  }

  const imageUri = resolveImageUri(insurerById.image as unknown);

  return (
    <PrivateScreenTemplate title="Seguradora">
      <ConfirmModal
        confirmText="Excluir"
        deniedText="Cancelar"
        toExclude
        isVisible={showDeleteModal}
        title="Deseja excluir a seguradora?"
        description="Ao excluir, os dados da seguradora serão removidos do sistema."
        onPressConfirm={() => {
          deleteInsurer(insurerId!);
          setShowDeleteModal(false);
        }}
        onPressDenied={() => setShowDeleteModal(false)}
      />
      <ScrollView
        showsVerticalScrollIndicator={false}
        style={{ flex: 1 }}
        contentContainerStyle={{ gap: 16, paddingBottom: paddings.lg }}
      >
        <View style={styles.imageContainer}>
          {imageUri ? (
            <Image
              source={{ uri: imageUri }}
              style={styles.image}
              resizeMode="contain"
            />
          ) : (
            <View style={styles.imagePlaceholder}>
              <MaterialIcons name="shield" size={48} color={colors.gray[300]} />
            </View>
          )}
        </View>

        <TouchableOpacity
          style={styles.navButton}
          activeOpacity={0.7}
          onPress={() =>
            router.push('/(private)/(admin)/(tabs)/seguradoras/tipos')
          }
        >
          <View style={styles.navButtonLeft}>
            <MaterialIcons name="list" size={22} color={colors.gray[700]} />
            <CustomTitle title="Listagem de Tipos" />
          </View>
          <MaterialIcons name="chevron-right" size={22} color={colors.gray[300]} />
        </TouchableOpacity>

        <View style={styles.titleRow}>
          <CustomTitle title="Detalhes da Seguradora" />
          <View style={{ flexDirection: 'row', gap: 8 }}>
            <IconButton
              iconColor={colors.primary}
              iconName="edit"
              onPress={() =>
                router.push(
                  `/(private)/(admin)/(tabs)/seguradoras/edit-seguradora?insurerId=${insurerId}`,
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
          <ToggleButton value={insurerById.active} onChange={() => {}} />
        </View>

        <View style={{ gap: 8 }}>
          <InfoLine title="Nome" content={insurerById.name} />
          <InfoLine title="CNPJ" content={formatCpfCnpj(insurerById.cnpj)} />
          <InfoLine title="Link para o site" content={insurerById.siteUri ?? '-'} />
          <InfoLine title="Link condições gerais" content={insurerById.generalConditionsUri ?? '-'} />
          <InfoLine title="Telefone" content={maskPhone(insurerById.phoneNumber.toString())} />
        </View>
      </ScrollView>
    </PrivateScreenTemplate>
  );
}

const styles = StyleSheet.create({
  imageContainer: {
    alignItems: 'center',
    paddingVertical: 8,
  },
  image: {
    width: 120,
    height: 120,
    borderRadius: 12,
  },
  imagePlaceholder: {
    width: 120,
    height: 120,
    borderRadius: 12,
    backgroundColor: colors.gray[100],
    alignItems: 'center',
    justifyContent: 'center',
  },
  titleRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  statusRow: {
    flexDirection: 'row',
  },
  navButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    padding: 16,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: colors.inputBorder,
    backgroundColor: colors.white,
  },
  navButtonLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
});
