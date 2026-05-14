import { colors, fontFamily, fontSizes } from '@/theme';
import { FC, ReactNode } from 'react';
import {
  ActivityIndicator,
  ModalProps,
  StyleSheet,
  TouchableOpacity,
  View,
} from 'react-native';
import { CustomText } from '../../atoms';
import { BaseModal } from '../BaseModal';

type ConfirmModalProps = ModalProps & {
  title: string;
  description?: string;
  confirmText: string;
  deniedText?: string;
  onPressConfirm: () => void;
  onPressDenied?: () => void;
  children?: ReactNode;
  isVisible: boolean;
  toExclude?: boolean;
  isLoading?: boolean;
};

export const ConfirmModal: FC<ConfirmModalProps> = ({
  title,
  description,
  confirmText,
  deniedText,
  onPressConfirm,
  onPressDenied,
  isVisible,
  isLoading,
  children,
  toExclude = false,
  ...rest
}) => {
  return (
    <BaseModal {...rest} onRequestClose={onPressDenied} visible={isVisible}>
      {/* Área de conteúdo com borda tracejada */}
      <View style={styles.dashedBox}>
        <CustomText style={styles.title} fontType="PoppinsBold">
          {title}
        </CustomText>
        {description ? (
          <CustomText style={styles.description}>{description}</CustomText>
        ) : (
          children
        )}
      </View>

      {/* Botões */}
      <View style={styles.actions}>
        {onPressDenied && deniedText && (
          <TouchableOpacity style={styles.cancelBtn} onPress={onPressDenied} activeOpacity={0.8}>
            <CustomText style={styles.cancelBtnText} fontType="PoppinsSemiBold">
              {deniedText}
            </CustomText>
          </TouchableOpacity>
        )}
        <TouchableOpacity style={styles.confirmBtn} onPress={onPressConfirm} activeOpacity={0.8}>
          {isLoading ? (
            <ActivityIndicator size={18} color={colors.white} />
          ) : (
            <CustomText style={styles.confirmBtnText} fontType="PoppinsSemiBold">
              {confirmText}
            </CustomText>
          )}
        </TouchableOpacity>
      </View>
    </BaseModal>
  );
};

const styles = StyleSheet.create({
  dashedBox: {
    borderWidth: 1,
    borderStyle: 'dashed',
    borderColor: '#4da3ff',
    paddingHorizontal: 18,
    paddingVertical: 22,
    alignItems: 'center',
    gap: 12,
    marginBottom: 24,
  },
  title: {
    fontSize: fontSizes.xxlarge,
    color: '#123d7a',
    textAlign: 'center',
    fontFamily: fontFamily.poppins.bold,
  },
  description: {
    fontSize: fontSizes.xlarge,
    color: '#333333',
    textAlign: 'center',
    lineHeight: fontSizes.xlarge * 1.5,
  },
  actions: {
    flexDirection: 'row',
    gap: 10,
  },
  cancelBtn: {
    flex: 1,
    height: 42,
    borderRadius: 4,
    borderWidth: 1,
    borderColor: '#123d7a',
    backgroundColor: '#ffffff',
    alignItems: 'center',
    justifyContent: 'center',
  },
  cancelBtnText: {
    fontSize: fontSizes.xlarge,
    color: '#123d7a',
  },
  confirmBtn: {
    flex: 1,
    height: 42,
    borderRadius: 4,
    borderWidth: 1,
    borderColor: '#123d7a',
    backgroundColor: '#123d7a',
    alignItems: 'center',
    justifyContent: 'center',
  },
  confirmBtnText: {
    fontSize: fontSizes.xlarge,
    color: '#ffffff',
  },
});
