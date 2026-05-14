import { fontSizes } from '@/theme';
import { StyleSheet } from 'react-native';

const style = StyleSheet.create({
  badge: {
    paddingVertical: 2,
    paddingHorizontal: 8,
    alignSelf: 'flex-start',
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: 3000,
  },
  badgeName: {
    fontSize: fontSizes.medium,
  },
});

export default style;
