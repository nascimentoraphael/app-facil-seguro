import * as ImagePicker from 'expo-image-picker';
import { useCallback } from 'react';
import { Alert, Linking } from 'react-native';

type UseImagePickerPermissionProps = {
  onGranted: () => void;
  onDenied?: () => void;
};

export const useImagePickerPermission = ({
  onGranted,
  onDenied,
}: UseImagePickerPermissionProps) => {
  const [libPerm, requestLibPerm] = ImagePicker.useMediaLibraryPermissions();

  const validate = useCallback(async () => {
    if (libPerm?.granted) {
      onGranted();
      return;
    }

    if (libPerm?.canAskAgain) {
      const result = await requestLibPerm();
      if (result.granted) {
        onGranted();
      } else {
        onDenied?.();
      }
      return;
    }

    Alert.alert(
      'Permissão necessária',
      'Precisamos de acesso às suas fotos. Vá até as configurações e permita manualmente.',
      [
        { text: 'Cancelar', style: 'cancel' },
        { text: 'Abrir Configurações', onPress: () => Linking.openSettings() },
      ],
    );
  }, [libPerm, requestLibPerm, onGranted, onDenied]);

  return { validate };
};
