import { paddings } from '@/theme';
import { Dimensions, Image, View } from 'react-native';

const LOGO_WIDTH = Dimensions.get('window').width * 0.9;
const LOGO_HEIGHT = LOGO_WIDTH * (73 / 215);

type HeaderPublicRoutesProps = {
  forceHideGoBack?: boolean;
};

export function HeaderPublicRoutes({ forceHideGoBack }: HeaderPublicRoutesProps) {
  return (
    <View
      style={{
        width: '100%',
        alignItems: 'center',
        justifyContent: 'center',
        paddingVertical: paddings.lg,
      }}
    >
      <Image
        source={require('@/assets/images/logo.png')}
        style={{ width: LOGO_WIDTH, height: LOGO_HEIGHT }}
        resizeMode="contain"
      />
    </View>
  );
}
