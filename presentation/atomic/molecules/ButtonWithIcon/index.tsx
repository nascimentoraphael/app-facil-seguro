import { colors, fontSizes } from '@/theme';
import { MaterialIcons } from '@expo/vector-icons';
import { TouchableOpacity, TouchableOpacityProps } from 'react-native';
import { CustomText } from '../../atoms';

type IconNames = keyof typeof MaterialIcons.glyphMap;

type ButtonWithIconProps = TouchableOpacityProps & {
  iconName: IconNames;
  text: string;
};

export function ButtonWithIcon({
  iconName,
  text,
  ...rest
}: ButtonWithIconProps) {
  return (
    <TouchableOpacity
      {...rest}
      activeOpacity={0.7}
      style={{
        padding: 10,
        flexDirection: 'row',
        justifyContent: 'center',
        gap: 8,
        alignItems: 'center',
        backgroundColor: colors.primary,
        borderRadius: 8,
      }}
    >
      <MaterialIcons name={iconName} size={24} color={colors.highlight} />
      <CustomText
        style={{
          fontSize: fontSizes.xlarge,
          color: colors.highlight,
        }}
      >
        {text}
      </CustomText>
    </TouchableOpacity>
  );
}
