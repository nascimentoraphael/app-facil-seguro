import { colors, fontSizes } from '@/theme';
import { FC } from 'react';
import { StyleSheet, View } from 'react-native';
import { CustomText } from '../../atoms/CustomText';

interface ContentTitleProps {
  title: string;
  quantity?: number;
}

export const ContentTitle: FC<ContentTitleProps> = ({
  title,
  quantity,
}: ContentTitleProps) => {
  return (
    <View style={styles.contentTitle}>
      <CustomText
        fontType="PoppinsMedium"
        style={{ fontSize: fontSizes.xlarge, color: colors.primary }}
      >
        {title}
      </CustomText>
      <CustomText
        fontType="PoppinsMedium"
        style={{ fontSize: fontSizes.xlarge, color: colors.primary }}
      >
        {quantity}
      </CustomText>
    </View>
  );
};

const styles = StyleSheet.create({
  contentTitle: {
    width: '100%',
    justifyContent: 'space-between',
    flexDirection: 'row',
  },
});
