import { colors } from '@/theme';
import { View } from 'react-native';

export const Divider = () => {
  return (
    <View
      style={{ width: '100%', height: 1, backgroundColor: colors.gray[200] }}
    />
  );
};
