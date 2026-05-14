import { fontSizes } from '@/theme';
import { StyleSheet, View } from 'react-native';
import { CustomText } from '../../atoms';

interface Topic {
  title: string;
  description: string;
}

export function Topic({ title, description }: Topic) {
  return (
    <View style={styles.topicContainer}>
      <CustomText
        style={{ fontSize: fontSizes.large }}
        fontType="PoppinsMedium"
      >
        •
      </CustomText>
      <CustomText
        style={{ fontSize: fontSizes.large, paddingLeft: 8 }}
        fontType="PoppinsMedium"
      >
        {title}
        <CustomText
          style={{ fontSize: fontSizes.large }}
          fontType="PoppinsRegular"
        >
          {description}
        </CustomText>
      </CustomText>
    </View>
  );
}

const styles = StyleSheet.create({
  topicContainer: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    justifyContent: 'flex-start',
  },
});
