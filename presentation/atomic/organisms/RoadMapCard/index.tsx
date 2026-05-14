import { colors } from '@/theme';
import { formatDate } from '@/utils';
import { View } from 'react-native';
import { CustomText, IconButton } from '../../atoms';
import { BaseCard } from '../BaseCard';

type RoadMapCardProps = {
  data: {
    roadMapNumber: number;
    clientName: string;
    createdAt: string;
  };
  onPress?: () => void;
};

export const RoadMapCard = ({ data, onPress }: RoadMapCardProps) => {
  return (
    <BaseCard onPress={onPress}>
      <View style={{ flexDirection: 'row', justifyContent: 'space-between' }}>
        <View>
          <CustomText fontType="PoppinsSemiBold">
            N° Roteiro - {data.roadMapNumber}
          </CustomText>
          <CustomText>Cliente: {data.clientName}</CustomText>
          <CustomText>Data de Criação: {formatDate(data.createdAt)}</CustomText>
        </View>
        <IconButton iconColor={colors.primary} iconName="arrow-forward-ios" />
      </View>
    </BaseCard>
  );
};
