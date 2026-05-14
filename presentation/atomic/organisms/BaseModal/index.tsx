import { FC, ReactNode } from 'react';
import { Modal, ModalProps, Pressable, StyleSheet } from 'react-native';

type BaseModalProps = ModalProps & {
  children: ReactNode;
};

export const BaseModal: FC<BaseModalProps> = ({ children, ...rest }) => {
  return (
    <Modal animationType="fade" transparent={true} {...rest}>
      <Pressable style={styles.overlay} onPress={rest.onRequestClose}>
        <Pressable style={styles.modalBox} onPress={() => {}}>
          {children}
        </Pressable>
      </Pressable>
    </Modal>
  );
};

const styles = StyleSheet.create({
  overlay: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: 'rgba(0, 0, 0, 0.25)',
  },
  modalBox: {
    width: 320,
    backgroundColor: '#ffffff',
    borderWidth: 2,
    borderColor: '#1e88ff',
    padding: 18,
  },
});
