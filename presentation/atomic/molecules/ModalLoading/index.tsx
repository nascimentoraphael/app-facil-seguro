import { colors, fontSizes, paddings } from '@/theme';
import { FC } from 'react';
import { ActivityIndicator, StyleSheet, View } from 'react-native';
import { CustomText } from '../../atoms/CustomText';
import { BaseModal } from '../../organisms';

type ModalLoadingProps = {
  visible: boolean;
  message?: string;
};

export const ModalLoading: FC<ModalLoadingProps> = ({ visible, message }) => {
  return (
    <BaseModal visible={visible} transparent animationType="fade">
      <View style={styles.content}>
        <ActivityIndicator size="large" color={colors.primary} />
        {message && (
          <CustomText fontType="PoppinsSemiBold" style={styles.message}>
            {message}
          </CustomText>
        )}
      </View>
    </BaseModal>
  );
};

const styles = StyleSheet.create({
  content: {
    alignItems: 'center',
    justifyContent: 'center',
    gap: 16,
    padding: paddings.xl,
  },
  message: {
    fontSize: fontSizes.xxlarge,
  },
});
