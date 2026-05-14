import { colors, fontFamily } from '@/theme';
import { FC } from 'react';
import { StyleSheet, TouchableOpacity, View } from 'react-native';
import { CustomText } from '../../atoms';
import { BaseModal } from '../BaseModal';

interface DefaultModalProps {
  title: string;
  description: string;
  confirmText: string;
  onPressConfirm: () => void;
  isVisible: boolean;
}

export const DefaultModal: FC<DefaultModalProps> = ({
  title,
  description,
  confirmText,
  onPressConfirm,
  isVisible,
}) => {
  return (
    <BaseModal visible={isVisible}>
      <View style={styles.modalContent}>
        <CustomText style={styles.title}>{title}</CustomText>
        <CustomText style={styles.description}>{description}</CustomText>
      </View>
      <TouchableOpacity style={styles.confirmButton} onPress={onPressConfirm}>
        <CustomText style={styles.confirmButtonText}>{confirmText}</CustomText>
      </TouchableOpacity>
    </BaseModal>
  );
};

const styles = StyleSheet.create({
  modalContent: {
    gap: 16,
  },
  title: {
    fontSize: 24,
    fontFamily: fontFamily.cooper,
    color: colors.gray[700],
    textAlign: 'center',
  },
  description: {
    fontSize: 16,
    textAlign: 'center',
    color: colors.gray[700],
  },
  confirmButton: {
    backgroundColor: colors.green[200],
    paddingVertical: 8,
    paddingHorizontal: 16,
    borderRadius: 1000,
  },
  confirmButtonText: {
    color: colors.white,
    fontSize: 16,
    textAlign: 'center',
    fontFamily: fontFamily.cooper,
  },
});
