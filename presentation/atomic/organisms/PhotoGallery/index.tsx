import { fontSizes, paddings } from '@/theme';
import { FC } from 'react';
import { FlatList } from 'react-native';
import { CustomText } from '../../atoms';
import GalleryImage from '../../atoms/GalleryImage';

type PhotoGalleryProps = {
  images: string[];
  onRemoveImage: (image: string) => void;
};

export const PhotoGallery: FC<PhotoGalleryProps> = ({
  images,
  onRemoveImage,
}) => {
  return (
    <FlatList
      showsVerticalScrollIndicator={false}
      ListEmptyComponent={
        <CustomText
          fontType="PoppinsLight"
          style={{ textAlign: 'center', fontSize: fontSizes.xlarge }}
        >
          Nenhuma fotografia tirada.Selecione uma opção para continuar
        </CustomText>
      }
      contentContainerStyle={{
        flexDirection: 'column',
        width: '100%',
        gap: 16,
        padding: paddings.xl,
      }}
      numColumns={3}
      columnWrapperStyle={{ gap: 16 }}
      data={images}
      horizontal={false}
      keyExtractor={item => item}
      renderItem={({ item }) => (
        <GalleryImage imageUri={item} onRemoveImage={onRemoveImage} />
      )}
    />
  );
};
