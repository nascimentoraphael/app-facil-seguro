import { colors, fontSizes } from '@/theme';
import { Ionicons } from '@expo/vector-icons';
import { router } from 'expo-router';
import { FC } from 'react';
import { StyleSheet, TouchableOpacity, View } from 'react-native';
import { CustomText } from '../CustomText';

interface SectionTitleProps {
  title: string;
  canGoBack?: boolean;
}

export const SectionTitle: FC<SectionTitleProps> = ({
  title,
  canGoBack = true,
}) => {
  const handleBack = () => {
    router.back();
  };

  return (
    <View
      style={[
        styles.container,
        { justifyContent: canGoBack ? 'space-between' : 'center' },
      ]}
    >
      {canGoBack && (
        <TouchableOpacity style={styles.backButton} onPress={handleBack}>
          <Ionicons
            back
            name="chevron-back-outline"
            size={24}
            color={colors.primary}
          />
        </TouchableOpacity>
      )}
      <CustomText fontType="PoppinsSemiBold" style={styles.title}>
        {title}
      </CustomText>
      {canGoBack && <View />}
    </View>
  );
};

const styles = StyleSheet.create({
  title: {
    fontSize: fontSizes.xxlarge,
    color: colors.primary,
  },
  container: {
    width: '100%',
    flexDirection: 'row',
    alignItems: 'center',
  },
  backButton: {
    padding: 8,
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: 8,
    backgroundColor: colors.gray[100],
  },
});
