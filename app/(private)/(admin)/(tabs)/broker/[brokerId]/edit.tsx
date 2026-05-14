import { useBroker } from '@/data/Broker';
import { EmptyListComponent } from '@/presentation/atomic/atoms';
import {
  BrokerForm,
  PrivateScreenTemplate,
} from '@/presentation/atomic/templates';
import { CreateBrokerSchemaProps } from '@/presentation/validators/Broker';
import { colors } from '@/theme';
import { maskPhone } from '@/utils';
import { formatCep } from '@/utils/formatCep';
import { formatCpfCnpj } from '@/utils/formatCpfCnpj';
import { removeMask } from '@/utils/removeMask';
import { useFocusEffect, useLocalSearchParams } from 'expo-router';
import { useCallback } from 'react';
import { ActivityIndicator, View } from 'react-native';

export default function UpdateBroker() {
  const { brokerId } = useLocalSearchParams<{ brokerId: string }>();

  const {
    updateBroker,
    getBrokerById,
    brokerById,
    getBrokerByIdRequestStatus,
  } = useBroker();

  useFocusEffect(
    useCallback(() => {
      if (brokerId) {
        getBrokerById(brokerId);
      }
    }, [brokerId]),
  );

  const onSubmit = (data: CreateBrokerSchemaProps) => {
    updateBroker(brokerId!, {
      active: data.active,
      name: data.name,
      cnpj: removeMask(data.cnpj),
      susep: data.susep ?? '',
      phoneNumber: removeMask(data.phoneNumber),
      responsibleName: data.responsibleName,
      image: data.image,
      address: {
        zipCode: removeMask(data.address.zipCode),
        state: data.address.state,
        city: data.address.city,
        neighborhood: data.address.neighborhood,
        street: data.address.street,
        number: data.address.number,
        complement: data.address.complement,
      },
    });
  };

  if (getBrokerByIdRequestStatus.status === 'pending' && !brokerById) {
    return (
      <View style={{ flex: 1 }}>
        <ActivityIndicator size={'large'} color={colors.primary} />
      </View>
    );
  }

  if (!brokerById) {
    return (
      <View style={{ flex: 1 }}>
        <EmptyListComponent message="Não há dados para exibir" />
      </View>
    );
  }

  const existingImageUri = brokerById.image?.relativePath
    ? `${process.env.EXPO_PUBLIC_API_URL}/images/${brokerById.image.relativePath}`
    : undefined;

  return (
    <PrivateScreenTemplate title="Editar Corretora">
      <BrokerForm
        mode="edit"
        onSubmit={onSubmit}
        initialData={{
          image: existingImageUri ?? '',
          active: brokerById.active,
          name: brokerById.name,
          cnpj: formatCpfCnpj(brokerById.cnpj),
          susep: brokerById.susep,
          phoneNumber: maskPhone(brokerById.phoneNumber.toString()),
          responsibleName: brokerById.responsibleName.toString(),
          address: {
            zipCode: formatCep(brokerById.address.zipCode),
            state: brokerById.address.state,
            city: brokerById.address.city,
            neighborhood: brokerById.address.neighborhood,
            street: brokerById.address.street,
            number: brokerById.address.number,
            complement: brokerById.address.complement ?? '',
          },
        }}
      />
    </PrivateScreenTemplate>
  );
}
