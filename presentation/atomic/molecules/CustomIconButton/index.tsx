import { fontSizes, paddings, radius } from '@/theme';
import { FC } from 'react';
import {
  StyleSheet,
  TouchableOpacity,
  TouchableOpacityProps,
  View,
} from 'react-native';
import { CustomText } from '../../atoms';
type VariantProps = 'default' | 'outlined';

type IconButtonProps = TouchableOpacityProps & {
  iconName: string;
  iconLibrary: string;
  text?: string;
  variant?: VariantProps;
  color?: string;
  size?: number;
  iconColor?: string;
  iconSize?: number;
};

export const CustomIconButton: FC<IconButtonProps> = ({
  iconName,
  iconLibrary: Icon,
  iconSize = 18,
  size,
  variant = 'default',
  color,
  iconColor = 'black',
  text,
  ...rest
}) => {
  return (
    <TouchableOpacity
      activeOpacity={0.7}
      style={[
        variant === 'default' ? styles.container : styles.containerOutlined,
        variant === 'default'
          ? { backgroundColor: color, width: size, height: size }
          : { borderColor: color, width: size, height: size },
      ]}
      {...rest}
    >
      <View style={styles.iconWrapper}>
        <Icon name={iconName} size={iconSize} color={iconColor} />
      </View>
      {text && (
        <CustomText style={[styles.text, { color: color }]}>{text}</CustomText>
      )}
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  container: {
    alignItems: 'center',
    justifyContent: 'center',
    padding: paddings.sm,
    borderRadius: radius.sm,
    flexDirection: 'row',
    gap: 6,
  },
  containerOutlined: {
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: radius.sm,
    padding: paddings.sm,
    borderWidth: 1,
    flexDirection: 'row',
    gap: 6,
  },
  iconWrapper: {
    justifyContent: 'center',
    alignItems: 'center',
  },
  text: {
    fontSize: fontSizes.xlarge,
  },
});
