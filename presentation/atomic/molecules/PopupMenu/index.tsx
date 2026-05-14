import { PopupMenuProps } from '@/src/constants/Popupmenu';
import { MaterialIcons } from '@expo/vector-icons';
import { FC, useState } from 'react';
import { Modal, TouchableOpacity, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { CustomText } from '../../atoms';
import { styles } from './styles';

export const PopupMenu: FC = () => {
  const [visible, setVisible] = useState(false);
  const options: PopupMenuProps[] = [
    {
      title: 'Editar',
      icon: 'edit',
      color: 'gray',
      action: () => alert('Editar'),
    },
    {
      title: 'Excluir',
      icon: 'delete',
      color: 'gray',
      action: () => alert('Editar'),
    },
  ];
  return (
    <>
      <TouchableOpacity
        activeOpacity={0.7}
        style={styles.button}
        onPress={() => setVisible(true)}
      >
        <MaterialIcons name="more-vert" size={24} color="white" />
      </TouchableOpacity>
      <Modal transparent={true} visible={visible}>
        <SafeAreaView
          style={{ flex: 1 }}
          onTouchStart={() => setVisible(false)}
        >
          <View style={styles.popup}>
            {options.map((options, index) => (
              <TouchableOpacity
                key={index}
                style={[
                  styles.option,
                  { borderBottomWidth: index === 0 ? 1 : 0 },
                ]}
                onPress={options.action}
              >
                <MaterialIcons
                  style={{ marginRight: 10 }}
                  name={options.icon}
                  size={24}
                  color={options.color}
                />
                <CustomText>{options.title}</CustomText>
              </TouchableOpacity>
            ))}
          </View>
        </SafeAreaView>
      </Modal>
    </>
  );
};
