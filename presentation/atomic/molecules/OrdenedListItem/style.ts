import { colors, fontSizes } from '@/theme';
import { StyleSheet } from 'react-native';

export const styles = StyleSheet.create({
  listItem: {
    width: '100%',
    flexDirection: 'row',
  },
  contentText: {
    fontSize: fontSizes.xlarge,
    color: colors.gray[700],
    textAlign: 'left',
  },
});
