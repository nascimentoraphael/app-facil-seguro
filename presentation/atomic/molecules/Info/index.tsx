import { fontSizes } from '@/theme';
import { FC } from 'react';
import { StyleSheet, View, ViewProps } from 'react-native';
import { CustomText } from '../../atoms';

type InfoProps = ViewProps & {
  title: string;
  description: string;
};

export const Info: FC<InfoProps> = ({
  description,
  title,
  ...rest
}: InfoProps) => {
  return (
    <View style={styles.userInfoContainer} {...rest}>
      <CustomText fontType="PoppinsMedium" style={styles.title}>
        {title}
      </CustomText>
      <CustomText fontType="PoppinsLight" style={styles.description}>
        {description}
      </CustomText>
    </View>
  );
};

const styles = StyleSheet.create({
  userInfoContainer: {
    alignItems: 'flex-start',
    gap: 4,
  },
  title: {
    fontSize: fontSizes.large,
  },
  description: {
    fontSize: fontSizes.xlarge,
  },
});
