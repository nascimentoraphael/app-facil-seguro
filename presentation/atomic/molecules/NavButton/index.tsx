import { colors, fontSizes } from '@/theme';
import { MaterialIcons } from '@expo/vector-icons';
import { FC } from 'react';
import {
  StyleSheet,
  TouchableOpacity,
  TouchableOpacityProps,
  View,
} from 'react-native';
import { CustomText } from '../../atoms';

type IconNames = keyof typeof MaterialIcons.glyphMap;

type NavButtonProps = TouchableOpacityProps & {
  title: string;
  iconName?: IconNames;
  description?: string;
};

export const NavButton: FC<NavButtonProps> = ({
  title,
  iconName,
  description,
  ...rest
}) => {
  return (
    <TouchableOpacity activeOpacity={0.6} {...rest} style={styles.container}>
      <View style={styles.iconContainer}>
        {iconName && (
          <MaterialIcons size={18} name={iconName} color={colors.primary} />
        )}
        <View style={{ flexDirection: 'column' }}>
          <CustomText style={styles.title}>{title}</CustomText>
          <CustomText style={styles.description}>{description}</CustomText>
        </View>
      </View>
      <MaterialIcons
        size={18}
        name={'arrow-forward-ios'}
        color={colors.primary}
      />
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  container: {
    width: '100%',
    padding: 12,
    flexDirection: 'row',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: colors.gray[200],
    borderRadius: 8,
    justifyContent: 'space-between',
  },
  iconContainer: {
    gap: 16,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
  },
  title: {
    fontSize: 16,
    color: colors.primary,
    textTransform: 'capitalize',
  },
  description: {
    fontSize: fontSizes.large,
    color: colors.gray[700],
  },
});
