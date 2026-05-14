import { colors, paddings, radius } from '@/theme';
import { FC } from 'react';
import { StyleSheet, View } from 'react-native';
import { HeaderPrivateRoutes } from '../../organisms';

interface PrivateScreenTemplateProps {
  children: React.ReactNode;
  title: string;
}

export const PrivateScreenTemplate: FC<PrivateScreenTemplateProps> = ({
  children,
  title,
}) => {
  return (
    <>
      <HeaderPrivateRoutes title={title} />
      <View style={styles.container}>
        <View style={styles.contentContainer}>{children}</View>
      </View>
    </>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.primary,
  },
  contentContainer: {
    backgroundColor: colors.white,
    flex: 1,
    paddingHorizontal: paddings.lg,
    paddingTop: paddings.lg,
    gap: 8,
    borderTopLeftRadius: radius.xxl,
    borderTopRightRadius: radius.xxl,
  },
});
