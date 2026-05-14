import { FC } from 'react';
import { View } from 'react-native';
import { CustomText } from '../../atoms';
import { styles } from './style';

interface OrdnedListItemProps {
  index: string;
  content: string;
}
const OrdenedListItem: FC<OrdnedListItemProps> = ({ index, content }) => {
  return (
    <View style={styles.listItem}>
      <View style={{ width: '5%', minWidth: 15 }}>
        <CustomText style={[styles.contentText]}>{index}</CustomText>
      </View>
      <View style={{ width: '95%', flexGrow: 1 }}>
        <CustomText style={styles.contentText}>{content}</CustomText>
      </View>
    </View>
  );
};

export default OrdenedListItem;
