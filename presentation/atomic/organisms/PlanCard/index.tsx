import { RentalPlans } from '@/model';
import { fontSizes } from '@/theme';
import { FC } from 'react';
import { View } from 'react-native';
import { CustomText } from '../../atoms';
import { BaseCard } from '../BaseCard';

type PlanCardProps = {
  data: RentalPlans;
  onPress?: () => void;
};

export const PlanCard: FC<PlanCardProps> = ({ data, onPress }) => {
  return (
    <BaseCard onPress={onPress}>
      <View
        style={{
          flexDirection: 'row',
          justifyContent: 'space-between',
        }}
      >
        <CustomText
          fontType="PoppinsSemiBold"
          style={{ fontSize: fontSizes.large }}
        >
          {data.name}
        </CustomText>
      </View>
      <CustomText numberOfLines={1} style={{ fontSize: fontSizes.large }}>
        {data.benefits.join(', ')}
      </CustomText>
    </BaseCard>
  );
};
