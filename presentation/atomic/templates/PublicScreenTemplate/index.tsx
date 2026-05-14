import { colors, paddings } from '@/theme';
import { FC } from 'react';
import { StyleSheet, View } from 'react-native';
import { HeaderPublicRoutes } from '../../organisms';

interface PublicScreenTemplateProps {
  children: React.ReactNode;
}

export const PublicScreenTemplate: FC<PublicScreenTemplateProps> = ({
  children,
}) => {
  return (
    <View style={styles.container}>
      <HeaderPublicRoutes />
      <View style={styles.contentContainer}>{children}</View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.white,
  },
  contentContainer: {
    flex: 1,
    width: '100%',
    backgroundColor: colors.white,
    paddingHorizontal: paddings.lg,
    paddingTop: paddings.lg,
  },
});
