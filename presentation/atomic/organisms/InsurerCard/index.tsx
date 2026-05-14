import { ImageFile } from '@/model/Broker/get-brokers.response';
import { colors } from '@/theme';
import { MaterialIcons } from '@expo/vector-icons';
import { Image, StyleSheet, View } from 'react-native';
import { CustomText } from '../../atoms';
import { BaseCard } from '../BaseCard';

type InsurerCardProps = {
  data: {
    name: string;
    cnpj: string;
    image?: ImageFile | string;
  };
  onPress?: () => void;
};

const resolveImageUri = (image: unknown): string | undefined => {
  if (typeof image === 'string') return image || undefined;
  if (image && typeof image === 'object') {
    const obj = image as Record<string, unknown>;
    if (typeof obj.relativePath === 'string' && obj.relativePath) {
      return `${process.env.EXPO_PUBLIC_API_URL}/images/${obj.relativePath}`;
    }
  }
  return undefined;
};

export const InsurerCard = ({ data, onPress }: InsurerCardProps) => {
  const imageUri = resolveImageUri(data.image);
  return (
    <BaseCard onPress={onPress}>
      <View style={styles.container}>
        {imageUri ? (
          <Image
            source={{ uri: imageUri }}
            style={styles.image}
            resizeMode="cover"
          />
        ) : (
          <View style={styles.imagePlaceholder}>
            <MaterialIcons name="shield" size={32} color={colors.gray[400]} />
          </View>
        )}
        <View style={styles.info}>
          <CustomText fontType="PoppinsSemiBold" numberOfLines={1}>
            {data.name}
          </CustomText>
          <CustomText numberOfLines={1}>CNPJ: {data.cnpj}</CustomText>
        </View>
      </View>
    </BaseCard>
  );
};

const styles = StyleSheet.create({
  container: {
    gap: 12,
  },
  image: {
    width: '100%',
    aspectRatio: 1,
    borderRadius: 5,
  },
  imagePlaceholder: {
    width: '100%',
    aspectRatio: 1,
    borderRadius: 5,
    backgroundColor: colors.gray[100],
    alignItems: 'center',
    justifyContent: 'center',
  },
  info: {
    gap: 2,
  },
});
