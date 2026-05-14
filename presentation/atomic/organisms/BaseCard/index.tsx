import { colors, paddings } from '@/theme';
import { FC } from 'react';
import {
  StyleSheet,
  TouchableOpacity,
  TouchableOpacityProps,
} from 'react-native';

type BaseCardProps = TouchableOpacityProps & {
  children?: React.ReactNode;
};

export const BaseCard: FC<BaseCardProps> = ({ children, ...rest }) => {
  return (
    <TouchableOpacity activeOpacity={0.8} {...rest} style={styles.card}>
      {children}
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  card: {
    width: '100%',
    padding: paddings.md,
    borderWidth: 1,
    borderRadius: 8,
    borderColor: colors.gray[200],
    gap: 4,
  },
});
