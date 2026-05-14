import { colors, fontSizes, radius } from '@/theme';
import { MaterialIcons } from '@expo/vector-icons';
import { FC } from 'react';
import { View } from 'react-native';
import { CustomText } from '../../atoms';

type IconNames = keyof typeof MaterialIcons.glyphMap;

type LandingTagProps = {
  text: string;
  icon?: IconNames;
};
export const LandingTags: FC<LandingTagProps> = ({ text, icon }) => {
  return (
    <View
      style={{
        flexDirection: 'row',
        gap: 8,
        padding: 8,
        backgroundColor: colors.blackTransparent,
        alignItems: 'center',
        borderRadius: radius.xxl,
      }}
    >
      {icon && <MaterialIcons name={icon} size={24} color="white" />}
      <CustomText
        style={{
          color: colors.white,
          fontSize: fontSizes.medium,
        }}
      >
        {text}
      </CustomText>
    </View>
  );
};
