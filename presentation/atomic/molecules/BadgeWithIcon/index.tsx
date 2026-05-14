import { colors } from '@/theme';
import { MaterialIcons } from '@expo/vector-icons';
import { FC } from 'react';
import { StyleSheet, View, ViewProps } from 'react-native';
import { CustomText } from '../../atoms';

type IconNames = keyof typeof MaterialIcons.glyphMap;

type BadgeWithIconProps = ViewProps & {
  text: string;
  iconName: IconNames;
  color?: string;
};

export const BadgeWithIcon: FC<BadgeWithIconProps> = ({
  text,
  iconName,
  color,
  ...rest
}) => {
  return (
    <View style={[styles.container, { borderColor: color }]} {...rest}>
      <MaterialIcons size={18} name={iconName} color={color} />
      <CustomText style={[styles.text, { color: color }]}>{text}</CustomText>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 1,
    borderColor: colors.primary,
    borderRadius: 1000,
    paddingHorizontal: 10,
    paddingVertical: 4,
    gap: 4,
    backgroundColor: 'transparent',
    height: 32,
  },

  text: {
    fontSize: 14,
  },
});
