import { useBroker } from '@/data/Broker';
import {
  CustomText,
  CustomTitle,
  IconButton,
} from '@/presentation/atomic/atoms';
import { InfoLine } from '@/presentation/atomic/molecules';
import { ConfirmModal } from '@/presentation/atomic/organisms';
import { PrivateScreenTemplate } from '@/presentation/atomic/templates';
import { colors, paddings } from '@/theme';
import { formatCpfCnpj, maskPhone } from '@/utils';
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

const resolveImageUri = (relativePath?: string): string | undefined => {
  if (!relativePath) return undefined;
  return `${process.env.EXPO_PUBLIC_API_URL}/images/${relativePath}`;
};

export default function Broker() {
  const router = useRouter();

  const [showDeleteBrokerModal, setShowDeleteBrokerModal] = useState(false);

  const {
    getBrokerById,
    getBrokerByIdRequestStatus,
    brokerById,
    deleteBroker,
    deleteBrokerRequestStatus,
  } = useBroker();

  const { brokerId } = useLocalSearchParams<{ brokerId: string }>();

  useFocusEffect(
    useCallback(() => {
      getBrokerById(brokerId!);
    }, [brokerId]),
  );

  if (getBrokerByIdRequestStatus.status === 'pending') {
    return (
      <View style={{ flex: 1 }}>
        <ActivityIndicator size={'large'} color={colors.primary} />
      </View>
    );
  }

  const brokerAddress = brokerById
    ? `${brokerById.address.street}, ${brokerById.address.number}, ${brokerById.address.neighborhood}, ${brokerById.address.city} - ${brokerById.address.state}`
    : '';

  const handleDeleteBroker = async () => {
    deleteBroker(brokerId!);
    setShowDeleteBrokerModal(false);
  };

  return (
    <PrivateScreenTemplate title="Corretora">
      <ConfirmModal
        confirmText="Excluir"
        deniedText="Cancelar"
        toExclude
        isVisible={showDeleteBrokerModal}
        onPressConfirm={handleDeleteBroker}
        title="Deseja excluir a corretora?"
        description="Ao excluir, os dados da corretora serão removidos do sistema."
        onPressDenied={() => setShowDeleteBrokerModal(false)}
      />
      <ScrollView
        showsVerticalScrollIndicator={false}
        style={{
          flex: 1,
        }}
        contentContainerStyle={{
          gap: 16,
          paddingBottom: paddings.lg,
        }}
      >
        <View style={styles.imageContainer}>
          {resolveImageUri(brokerById?.image?.relativePath) ? (
            <Image
              source={{ uri: resolveImageUri(brokerById?.image?.relativePath) }}
              style={styles.image}
              resizeMode="contain"
            />
          ) : (
            <View style={styles.imagePlaceholder}>
              <MaterialIcons name="business" size={48} color={colors.gray[300]} />
            </View>
          )}
        </View>

        <View
          style={{
            flexDirection: 'row',
            justifyContent: 'space-between',
            alignItems: 'center',
          }}
        >
          <CustomTitle title="Detalhes da Corretora" />
          <View style={{ flexDirection: 'row', gap: 8 }}>
            <IconButton
              iconColor={colors.primary}
              iconName="edit"
              onPress={() => {
                router.push(
                  `/(private)/(admin)/(tabs)/broker/${brokerId}/edit`,
                );
              }}
            />
            <IconButton
              iconColor={colors.red[300]}
              iconName="delete"
              onPress={() => setShowDeleteBrokerModal(true)}
            />
          </View>
        </View>
        <TouchableOpacity
          style={{
            padding: paddings.md,
            borderRadius: 8,
            borderWidth: 1,
            borderColor: colors.gray[200],
            flexDirection: 'row',
            justifyContent: 'space-between',
            alignItems: 'center',
          }}
          onPress={() =>
            router.push(`/(private)/(admin)/(tabs)/broker/${brokerId}/insurer`)
          }
        >
          <View style={{ flexDirection: 'row', gap: 16, alignItems: 'center' }}>
            <MaterialIcons size={24} color={colors.gray[700]} name="shield" />
            <CustomText
              fontType="PoppinsSemiBold"
              style={{ color: colors.gray[700] }}
            >
              Listagem de Seguradoras
            </CustomText>
          </View>
          <MaterialIcons
            size={24}
            color={colors.gray[300]}
            name="chevron-right"
          />
        </TouchableOpacity>

        <TouchableOpacity
          style={{
            padding: paddings.md,
            borderRadius: 8,
            borderWidth: 1,
            borderColor: colors.gray[200],
            flexDirection: 'row',
            justifyContent: 'space-between',
            alignItems: 'center',
          }}
          onPress={() =>
            router.push(`/(private)/(admin)/(tabs)/broker/${brokerId}/clientes`)
          }
        >
          <View style={{ flexDirection: 'row', gap: 16, alignItems: 'center' }}>
            <MaterialIcons size={24} color={colors.gray[700]} name="people" />
            <CustomText
              fontType="PoppinsSemiBold"
              style={{ color: colors.gray[700] }}
            >
              Listagem de Clientes
            </CustomText>
          </View>
          <MaterialIcons
            size={24}
            color={colors.gray[300]}
            name="chevron-right"
          />
        </TouchableOpacity>

        <View style={{ gap: 8 }}>
          <InfoLine
            title="Nome"
            content={brokerById?.name ?? ''}
          />
          <InfoLine
            title="CNPJ"
            content={brokerById ? formatCpfCnpj(brokerById.cnpj) : ''}
          />
          <InfoLine
            title="SUSEP"
            content={brokerById?.susep ?? ''}
          />
          <InfoLine
            title="Endereço"
            content={brokerAddress}
          />
          <InfoLine
            title="Complemento"
            content={brokerById?.address.complement ?? ''}
          />
          <InfoLine
            title="Responsável"
            content={brokerById?.responsibleName?.toString() ?? ''}
          />
          <InfoLine
            title="Telefone"
            content={brokerById ? maskPhone(brokerById.phoneNumber.toString()) : ''}
          />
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
});
