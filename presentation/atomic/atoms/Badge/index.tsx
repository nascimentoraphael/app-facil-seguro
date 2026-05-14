import { FC } from 'react';
import { View } from 'react-native';
import { CustomText } from '../CustomText';
import style from './style';

interface BadgeProps {
  name: string;
  color: string;
  colorName: string;
}

export const Badge: FC<BadgeProps> = ({ color, colorName, name }) => {
  return (
    <View style={[style.badge, { backgroundColor: color }]}>
      <CustomText
        fontType="PoppinsMedium"
        style={[style.badgeName, { color: colorName }]}
      >
        {name}
      </CustomText>
    </View>
  );
};
