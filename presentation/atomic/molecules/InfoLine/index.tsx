import { FC } from 'react';
import { View } from 'react-native';
import { CustomText } from '../../atoms';

type InfoLineProps = {
  title: string;
  content: string;
};

export const InfoLine: FC<InfoLineProps> = ({ title, content }) => {
  return (
    <View style={{ alignItems: 'flex-start' }}>
      <CustomText fontType="PoppinsSemiBold">{title}</CustomText>
      <CustomText>{content}</CustomText>
    </View>
  );
};
