import { colors } from '@/theme';
import { MaterialIcons } from '@expo/vector-icons';
import { useRef, useState } from 'react';
import { StyleSheet, TouchableOpacity, View } from 'react-native';
import { CustomText } from '../../atoms';

type IconNames = keyof typeof MaterialIcons.glyphMap;

interface TooltipProps {
  iconName: IconNames;
  text: string;
}

export function Tooltip({ iconName, text }: TooltipProps) {
  const buttonRef = useRef(null);
  const [tooltipVisible, setTooltipVisible] = useState(false);

  const toggleTooltip = () => {
    setTooltipVisible(!tooltipVisible);
  };

  return (
    <>
      <TouchableOpacity
        ref={buttonRef}
        style={styles.button}
        onPress={toggleTooltip}
      >
        <MaterialIcons name={iconName} size={24} color={colors.gray[900]} />
      </TouchableOpacity>

      {tooltipVisible && (
        <View style={styles.tooltipContainer}>
          <View style={styles.tooltipBox}>
            <CustomText style={styles.tooltipText}>{text}</CustomText>
          </View>
        </View>
      )}
    </>
  );
}

const styles = StyleSheet.create({
  button: {
    position: 'absolute',
    top: 0,
    right: 0,
    zIndex: 2,
  },
  tooltipContainer: {
    position: 'absolute',
    top: 24,
    right: 10,
    alignItems: 'center',
    zIndex: 1,
  },
  tooltipBox: {
    backgroundColor: colors.offWhite,
    padding: 10,
    borderRadius: 4,
    maxWidth: 200,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.25,
    shadowRadius: 3.84,
    elevation: 5,
  },
  tooltipText: {
    color: colors.gray[900],
  },
});
