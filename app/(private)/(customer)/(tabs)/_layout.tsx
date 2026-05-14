import { TabBarButton } from '@/presentation/atomic/atoms/TabBarButton';
import { colors } from '@/theme';
import { MaterialIcons } from '@expo/vector-icons';
import { Tabs } from 'expo-router';

export default function _layout() {
  return (
    <Tabs
      screenOptions={{
        headerShown: false,
        tabBarActiveTintColor: colors.primary,
        tabBarInactiveTintColor: colors.gray[500],
        tabBarButton: props => <TabBarButton {...props} />,
      }}
    >
      <Tabs.Screen
        name="policies"
        options={{
          tabBarLabel: 'Apólices',
          tabBarIcon: ({ color }) => (
            <MaterialIcons color={color} size={24} name="description" />
          ),
        }}
      />
      <Tabs.Screen
        name="(profile)"
        options={{
          tabBarLabel: 'Perfil',
          tabBarIcon: ({ color }) => (
            <MaterialIcons color={color} size={24} name="person" />
          ),
        }}
      />
    </Tabs>
  );
}
