import { colors, fontSizes } from '@/theme';
import { FC } from 'react';
import {
  StyleSheet,
  TouchableOpacity,
  TouchableOpacityProps,
} from 'react-native';
import { CustomText } from '../CustomText';

type LinkButtonProps = TouchableOpacityProps & {
  text: string;
};

export const LinkButton: FC<LinkButtonProps> = ({ text, ...rest }) => {
  return (
    <TouchableOpacity activeOpacity={0.7} {...rest}>
      <CustomText style={styles.text}>{text}</CustomText>
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  text: {
    fontSize: fontSizes.large,
    color: colors.primary,
  },
});
