import { FC } from 'react';
import { View } from 'react-native';
import { CustomText } from '../CustomText';

type EmptyListComponentProps = {
  message: string;
};

export const EmptyListComponent: FC<EmptyListComponentProps> = ({
  message,
}) => {
  return (
    <View
      style={{
        flex: 1,
        alignItems: 'center',
        justifyContent: 'flex-start',
      }}
    >
      <CustomText>{message}</CustomText>
    </View>
  );
};
