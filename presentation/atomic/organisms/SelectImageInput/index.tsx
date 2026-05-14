import { colors, fontSizes, paddings, radius } from '@/theme';
import { MaterialIcons } from '@expo/vector-icons';
import * as ImagePicker from 'expo-image-picker';
import { FC, useEffect, useState } from 'react';
import { Image, StyleSheet, TouchableOpacity, View } from 'react-native';
import { CustomText } from '../../atoms';

type SelectImageInputProps = {
  onChangeImage: (image: ImagePicker.ImagePickerAsset | null) => void;
  imageUri?: string;
  description: string;
  label: string;
};

export const SelectImageInput: FC<SelectImageInputProps> = ({
  onChangeImage,
  imageUri,
  description,
  label,
}) => {
  const [image, setImage] = useState<string | null>(null);

  useEffect(() => {
    if (imageUri) {
      setImage(imageUri);
    }
  }, [imageUri]);

  const pickImage = async () => {
    let result = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: 'images',
      allowsEditing: true,
      quality: 1,
    });

    if (!result.canceled && result.assets && result.assets.length > 0) {
      setImage(result.assets[0].uri);

      onChangeImage(result.assets[0]);
    }
  };

  return (
    <View style={styles.inputContainer}>
      <CustomText style={styles.inputLabel}>{label}</CustomText>
      <TouchableOpacity
        onPress={pickImage}
        activeOpacity={0.7}
        style={styles.container}
      >
        <View style={styles.buttonContainer}>
          {image ? (
            <Image source={{ uri: image }} style={styles.image} resizeMode="contain" />
          ) : (
            <>
              <View style={styles.iconContainer}>
                <MaterialIcons
                  name="image"
                  size={24}
                  color={colors.gray[500]}
                />
              </View>
              <View>
                <CustomText
                  fontType="PoppinsRegular"
                  style={{ fontSize: fontSizes.xlarge, textAlign: 'center' }}
                >
                  {description}
                </CustomText>
                <CustomText
                  fontType="PoppinsRegular"
                  style={{ fontSize: fontSizes.small, textAlign: 'center' }}
                >
                  Utilize um dos formatos: JPEG, JPG, PNG.
                </CustomText>
              </View>
            </>
          )}
        </View>
      </TouchableOpacity>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    borderWidth: 1,
    borderColor: colors.inputBorder,
    borderRadius: radius.sm,
    alignItems: 'center',
    justifyContent: 'center',
    padding: paddings.lg,
  },
  buttonContainer: {
    alignItems: 'center',
    gap: 16,
    width: '100%',
  },
  iconContainer: {
    width: '20%',
    alignItems: 'center',
    backgroundColor: colors.gray[200],
    padding: 10,
    borderRadius: radius.sm,
  },
  image: {
    width: '100%',
    height: 200,
    borderRadius: radius.sm,
  },
  inputLabel: {
    color: colors.black,
    fontSize: fontSizes.large,
  },
  inputContainer: {
    gap: 8,
  },
});
