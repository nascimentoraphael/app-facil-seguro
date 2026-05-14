import { colors, fontSizes, paddings, radius } from '@/theme';
import { MaterialIcons } from '@expo/vector-icons';
import React from 'react';
import {
  Dimensions,
  LayoutRectangle,
  Modal,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';

interface OptionItem {
  icon: keyof typeof MaterialIcons.glyphMap;
  text: string;
  onPress: () => void;
  color?: string;
}

interface OptionsModalProps {
  isVisible: boolean;
  onClose: () => void;
  position: LayoutRectangle | null;
  options: OptionItem[];
}

export const OptionsModal: React.FC<OptionsModalProps> = ({
  isVisible,
  onClose,
  position,
  options,
}) => {
  const handleOptionPress = (action: () => void) => {
    onClose();
    action();
  };

  if (!position) return null;

  const modalWidth = 120;
  const modalHeight = options.length * 45;

  const { width: screenW, height: screenH } = Dimensions.get('window');
  const GAP = 6;
  const MARGIN = 16;

  const spaceBelow = screenH - (position.y + position.height);
  const spaceAbove = position.y;

  const shouldOpenUp =
    spaceAbove >= modalHeight + GAP || spaceAbove > spaceBelow;

  const OFFSET = 15;

  const top = shouldOpenUp
    ? Math.max(MARGIN, position.y - modalHeight - GAP + OFFSET)
    : Math.min(
        screenH - modalHeight - MARGIN,
        position.y + position.height + GAP + OFFSET,
      );

  const left = Math.min(
    Math.max(MARGIN, position.x + position.width - modalWidth),
    screenW - modalWidth - MARGIN,
  );

  return (
    <Modal transparent visible={isVisible} onRequestClose={onClose}>
      <TouchableOpacity
        style={StyleSheet.absoluteFillObject}
        activeOpacity={1}
        onPress={onClose}
      >
        <View
          style={[
            styles.modal,
            {
              position: 'absolute',
              top,
              left,
              width: modalWidth,
              height: modalHeight,
            },
          ]}
        >
          {options.map((item, index) => (
            <TouchableOpacity
              key={index}
              style={styles.option}
              onPress={() => handleOptionPress(item.onPress)}
            >
              <MaterialIcons
                name={item.icon}
                size={20}
                color={item.color || colors.primary}
              />
              <Text
                style={[
                  styles.optionText,
                  item.color ? { color: item.color } : {},
                ]}
              >
                {item.text}
              </Text>
            </TouchableOpacity>
          ))}
        </View>
      </TouchableOpacity>
    </Modal>
  );
};

const styles = StyleSheet.create({
  modal: {
    backgroundColor: '#fff',
    borderRadius: radius.sm,
    paddingVertical: 4,
    paddingHorizontal: paddings.sm,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.25,
    shadowRadius: 8,
    elevation: 6,
  },
  option: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: paddings.sm,
    gap: 8,
  },
  optionText: { fontSize: fontSizes.large },
});
