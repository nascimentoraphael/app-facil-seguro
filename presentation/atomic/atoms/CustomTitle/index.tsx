import { colors, fontSizes } from '@/theme';
import { FC } from 'react';
import { TextProps } from 'react-native';
import { CustomText } from '../CustomText';

export type CustomTitleProps = TextProps & {
  title: string;
};

export const CustomTitle: FC<CustomTitleProps> = ({ title, ...rest }) => {
  return (
    <CustomText
      fontType="PoppinsMedium"
      style={{ color: colors.primary, fontSize: fontSizes.xlarge }}
      {...rest}
    >
      {title}
    </CustomText>
  );
};
