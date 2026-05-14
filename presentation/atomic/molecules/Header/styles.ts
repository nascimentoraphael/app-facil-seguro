import { colors, fontFamily, fontSizes, paddings } from '@/theme';
import { StyleSheet } from 'react-native';

export const styles = StyleSheet.create({
  header: {
    backgroundColor: colors.green[200],
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: paddings.xl,
    paddingHorizontal: paddings.md,
    justifyContent: 'space-between',
    position: 'relative',
  },
  title: {
    color: colors.white,
    fontFamily: fontFamily.cooper,
    fontSize: fontSizes.xxxxlarge,
  },

  iconContainer: {
    paddingLeft: paddings.sm,
  },
  emptyContainer: {
    width: 24,
    height: 24,
  },
  dropdown: {
    borderRadius: 33,
    width: 200,
    alignItems: 'flex-end',
    justifyContent: 'flex-end',
    position: 'absolute',
    right: 14,
  },
});
