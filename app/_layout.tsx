import { RoadMapProvider } from '@/data';
import { AuthProvider, useAuth } from '@/data/Auth';
import { BrokerProvider } from '@/data/Broker';
import { InsurerPolicyProvider } from '@/data/InsurerPolicy';
import { InsuranceTypeProvider } from '@/data/InsuranceType';
import { InsurerProvider } from '@/data/Insurer';
import { PasswordProvider } from '@/data/Password';
import { UserProvider } from '@/data/User';
import { useStorageState } from '@/hooks';
import { forbiddenInterceptor } from '@/service';
import { colors } from '@/theme';
import { FontAwesome } from '@expo/vector-icons';
import { useFonts } from 'expo-font';
import { SplashScreen, Stack, useFocusEffect } from 'expo-router';
import { useCallback, useEffect } from 'react';
import { GestureHandlerRootView } from 'react-native-gesture-handler';
import { KeyboardProvider } from 'react-native-keyboard-controller';
import 'react-native-reanimated';
import { SafeAreaView } from 'react-native-safe-area-context';
import Toast from 'react-native-toast-message';

export const unstable_settings = {
  initialRouteName: '(public)',
};

export default function RootLayout() {
  const [
    [isLoadingSessionStorage, sessionTokenStorage],
    setSessionTokenStorage,
  ] = useStorageState('token');
  const [
    [isLoadingSessionUserStorage, sessionUserStorage],
    setSessionUserStorage,
  ] = useStorageState('user');

  const [loaded, error] = useFonts({
    PoppinsBlack: require('../assets/fonts/Poppins-Black.ttf'),
    PoppinsBold: require('../assets/fonts/Poppins-Bold.ttf'),
    PoppinsExtraBold: require('../assets/fonts/Poppins-ExtraBold.ttf'),
    PoppinsExtraLight: require('../assets/fonts/Poppins-ExtraLight.ttf'),
    PoppinsLight: require('../assets/fonts/Poppins-Light.ttf'),
    PoppinsMedium: require('../assets/fonts/Poppins-Medium.ttf'),
    PoppinsRegular: require('../assets/fonts/Poppins-Regular.ttf'),
    PoppinsSemiBold: require('../assets/fonts/Poppins-SemiBold.ttf'),
    PoppinsThin: require('../assets/fonts/Poppins-Thin.ttf'),
    ...FontAwesome.font,
  });

  useEffect(() => {
    if (error) throw error;
  }, [error]);

  useEffect(() => {
    if (loaded && !isLoadingSessionUserStorage && !isLoadingSessionStorage) {
      SplashScreen.hideAsync();
    }
  }, [loaded, isLoadingSessionUserStorage, isLoadingSessionStorage]);

  if (!loaded) {
    return null;
  }

  return (
    <AuthProvider>
      <RootLayoutNav />
    </AuthProvider>
  );
}

function RootLayoutNav() {
  const { session, signOut } = useAuth();

  useFocusEffect(
    useCallback(() => {
      forbiddenInterceptor(() => {
        signOut();
      });
    }, []),
  );

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: colors.primary }}>
      <GestureHandlerRootView>
        <KeyboardProvider preload>
          <UserProvider>
            <PasswordProvider>
              <BrokerProvider>
                <InsurerProvider>
                <InsurerPolicyProvider>
                <InsuranceTypeProvider>
                <RoadMapProvider>
                  <Stack
                    screenOptions={{
                      headerShown: false,
                    }}
                  >
                    <Stack.Protected guard={!session}>
                      <Stack.Screen name="(public)" />
                    </Stack.Protected>
                    <Stack.Protected guard={!!session}>
                      <Stack.Screen name="(private)" />
                    </Stack.Protected>
                  </Stack>
                  <Toast />
                </RoadMapProvider>
                </InsuranceTypeProvider>
                </InsurerPolicyProvider>
                </InsurerProvider>
              </BrokerProvider>
            </PasswordProvider>
          </UserProvider>
        </KeyboardProvider>
      </GestureHandlerRootView>
    </SafeAreaView>
  );
}
