import { colors } from '@/theme';
import { MaterialIcons } from '@expo/vector-icons';
import { FC } from 'react';
import { StyleSheet, View } from 'react-native';
import { CustomText } from '../../atoms';

type IconNames = keyof typeof MaterialIcons.glyphMap;
interface CardInfoProps {
  text: string;
  iconName: IconNames;
}

export const CardInfo: FC<CardInfoProps> = ({
  iconName,
  text,
}: CardInfoProps) => {
  return (
    <View style={styles.cardInfo}>
      <MaterialIcons name={iconName} size={24} color={colors.gray[500]} />
      <CustomText fontType="PoppinsRegular" style={{ color: colors.black }}>
        {text}
      </CustomText>
    </View>
  );
};

const styles = StyleSheet.create({
  cardInfo: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'flex-start',
    gap: 8,
  },
});
