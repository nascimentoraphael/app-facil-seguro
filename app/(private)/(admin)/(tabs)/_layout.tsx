import { useAuth } from '@/data/Auth';
import { UserRole } from '@/model/User';
import { TabBarButton } from '@/presentation/atomic/atoms/TabBarButton';
import { colors } from '@/theme';
import { MaterialIcons } from '@expo/vector-icons';
import { Tabs } from 'expo-router';

export default function _layout() {
  const { sessionUser } = useAuth();
  const isBroker = sessionUser?.role === UserRole.INSURANCE_BROKER;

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
        name="broker"
        options={{
          tabBarLabel: 'Corretora',
          tabBarIcon: ({ color }) => (
            <MaterialIcons color={color} size={24} name="business" />
          ),
        }}
      />
      <Tabs.Screen
        name="corretores"
        options={{
          href: isBroker ? null : undefined,
          tabBarLabel: 'Corretores',
          tabBarIcon: ({ color }) => (
            <MaterialIcons color={color} size={24} name="badge" />
          ),
        }}
      />
      <Tabs.Screen
        name="seguradoras"
        options={{
          href: isBroker ? null : undefined,
          tabBarLabel: 'Seguradoras',
          tabBarIcon: ({ color }) => (
            <MaterialIcons color={color} size={24} name="shield" />
          ),
        }}
      />
      <Tabs.Screen
        name="clientes"
        options={{
          href: isBroker ? null : undefined,
          tabBarLabel: 'Clientes',
          tabBarIcon: ({ color }) => (
            <MaterialIcons color={color} size={24} name="people" />
          ),
        }}
      />
      <Tabs.Screen
        name="profile"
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
