import { colors } from '@/theme';
import { View } from 'react-native';
import { CustomText, IconButton } from '../../atoms';
import { BaseCard } from '../BaseCard';

type CollaboratorCardProps = {
  data: {
    name: string;
    cpf: string;
  };
  onPress?: () => void;
};

export const CollaboratorCard = ({ data, onPress }: CollaboratorCardProps) => {
  return (
    <BaseCard onPress={onPress}>
      <View style={{ flexDirection: 'row', justifyContent: 'space-between' }}>
        <View>
          <CustomText fontType="PoppinsSemiBold">{data.name}</CustomText>
          <CustomText>CNPJ: {data.cpf}</CustomText>
        </View>
        <IconButton iconColor={colors.primary} iconName="arrow-forward-ios" />
      </View>
    </BaseCard>
  );
};
