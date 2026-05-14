import { colors } from '@/theme';
import { MaterialIcons } from '@expo/vector-icons';
import { StyleSheet, TouchableOpacity, View } from 'react-native';
import { CustomText } from '../../atoms';

interface FloatingActionButtonProps {
  onPress: () => void;
  iconName: keyof typeof MaterialIcons.glyphMap;
  text?: string;
}

export const FloatingActionButton = ({
  onPress,
  iconName,
  text,
}: FloatingActionButtonProps) => {
  return (
    <View style={styles.container}>
      <TouchableOpacity
        activeOpacity={0.7}
        style={styles.button}
        onPress={onPress}
      >
        <MaterialIcons name={iconName} size={24} color="#fff" />
        {text && (
          <CustomText fontType="PoppinsMedium" style={{ color: colors.white }}>
            {text}
          </CustomText>
        )}
      </TouchableOpacity>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    zIndex: 200,
    position: 'absolute',
    bottom: 20,
    right: 16,
    elevation: 5,
  },
  button: {
    backgroundColor: colors.primary,
    borderRadius: 30,
    padding: 16,
    justifyContent: 'center',
    gap: 8,
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.25,
    shadowRadius: 3.5,
    elevation: 5,
    flexDirection: 'row',
  },
});
