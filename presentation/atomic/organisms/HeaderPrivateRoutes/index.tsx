import { useAuth } from '@/data/Auth';
// import { useAuth } from '@/data';
import { colors, fontSizes, paddings } from '@/theme';
import { MaterialIcons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import { FC } from 'react';
import { TouchableOpacity, View } from 'react-native';
import { CustomText } from '../../atoms';

type HeaderPrivateRoutesProps = {
  title: string;
};

export const HeaderPrivateRoutes: FC<HeaderPrivateRoutesProps> = ({
  title,
}) => {
  const { canGoBack, back } = useRouter();
  const { signOut } = useAuth();

  const canBack = canGoBack();

  return (
    <View
      style={{
        flexDirection: 'row',
        justifyContent: 'space-between',
        height: 72,
        paddingVertical: paddings.md,
        paddingHorizontal: paddings.lg,
        alignItems: 'center',
        backgroundColor: colors.primary,
      }}
    >
      {canBack ? (
        <TouchableOpacity
          onPress={back}
          style={{ flex: 1, alignItems: 'flex-start' }}
        >
          <MaterialIcons name={'chevron-left'} size={24} color={colors.white} />
        </TouchableOpacity>
      ) : (
        <View style={{ flex: 1 }} />
      )}
      <CustomText
        style={{
          color: colors.white,
          flex: 5,
          textAlign: 'center',
          fontSize: fontSizes.xxlarge,
        }}
        fontType="PoppinsMedium"
      >
        {title}
      </CustomText>
      <TouchableOpacity
        onPress={signOut}
        style={{ padding: 8, flex: 1, alignItems: 'flex-end' }}
      >
        <MaterialIcons name={'exit-to-app'} size={24} color={colors.white} />
      </TouchableOpacity>
    </View>
  );
};
