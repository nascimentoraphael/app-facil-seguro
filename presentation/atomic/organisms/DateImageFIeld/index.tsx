import { useImagePicker } from '@/hooks';
import { colors, fontSizes } from '@/theme';
import { useCallback, useState } from 'react';
import { Linking, StyleSheet, Text, View } from 'react-native';
import { Button, CustomText } from '../../atoms';
import GalleryImage from '../../atoms/GalleryImage';
import DatePickerInput from '../../molecules/DatePickerInput';
import { Camera } from '../Camera';
import { ConfirmModal } from '../ConfirmModal';

interface TextImageFieldProps {
  onDateChange: (date: Date) => void;
  onImageChange: (image: string | null) => void;
  imageError?: string;
  dateError?: string;
}

export default function DateImageField({
  onDateChange,
  onImageChange,
  imageError,
  dateError,
}: TextImageFieldProps) {
  const {
    handlePickImages,
    setShowModalRequestCameraPermission,
    showModalRequestCameraPermission,
    showModalRequestLibraryPermission,
  } = useImagePicker();

  const [image, setImage] = useState<string>('');
  const [cameraVisible, setCameraVisible] = useState(false);

  const removeImage = useCallback(() => {
    setImage('');
    onImageChange(null);
  }, [onImageChange]);

  const pickImages = useCallback(async () => {
    const pickedImages = await handlePickImages();
    if (pickedImages?.length) {
      setImage(pickedImages[0]);
      onImageChange(pickedImages[0]);
    }
  }, [handlePickImages, onImageChange]);

  const handleCameraFinish = useCallback(
    (newImages: string[]) => {
      setImage(newImages[0]);
      onImageChange(newImages[0]);
      setCameraVisible(false);
    },
    [onImageChange],
  );

  return (
    <View
      style={{
        gap: 16,
        flexDirection: 'column',
      }}
    >
      <ConfirmModal
        title="Permissões de acesso"
        description="Ative em configurações o uso da câmera e o acesso à galeria e recarregue o app"
        onPressDenied={() => setShowModalRequestCameraPermission(false)}
        onPressConfirm={() => {
          Linking.openSettings();
          setShowModalRequestCameraPermission(false);
        }}
        isVisible={
          showModalRequestCameraPermission || showModalRequestLibraryPermission
        }
        deniedText="Sair"
        confirmText="Ativar"
      />

      <DatePickerInput
        label="Data da última manutenção periódica *"
        placeholder="dd/mm/yyyy"
        onDateChange={onDateChange}
      />
      {dateError && (
        <Text style={{ color: 'red', marginTop: 4 }}>{dateError}</Text>
      )}
      <CustomText style={{ fontSize: fontSizes.large, color: colors.black }}>
        Foto do adesivo de manutenção *
      </CustomText>
      <View style={styles.optionsContainer}>
        <Button
          leftIcon="photo-library"
          text="Selecionar da Galeria"
          variant="outlined"
          onPress={pickImages}
        />
        <Button
          onPress={() => setCameraVisible(true)}
          leftIcon="camera"
          text="Abrir Câmera"
          variant="outlined"
        />
      </View>
      {imageError && (
        <Text style={{ color: 'red', marginTop: 4 }}>{imageError}</Text>
      )}

      <View style={{ display: cameraVisible ? 'flex' : 'none' }}>
        <Camera
          onFinish={handleCameraFinish}
          isVisible={cameraVisible}
          onClose={() => setCameraVisible(false)}
        />
      </View>

      {image && (
        <View style={{ alignItems: 'center', justifyContent: 'center' }}>
          <GalleryImage imageUri={image} onRemoveImage={() => removeImage()} />
        </View>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  optionsContainer: {
    width: '100%',
    borderWidth: 1,
    borderColor: colors.inputBorder,
    padding: 16,
    gap: 16,
    borderRadius: 8,
  },
  flatListContainer: {
    gap: 16,
    paddingVertical: 10,
    paddingRight: 10,
    alignItems: 'center',
  },
});
