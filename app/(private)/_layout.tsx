import { useAuth } from '@/data/Auth';
import { UserRole } from '@/model/User';
import { Stack } from 'expo-router';

export default function PrivateLayout() {
  const { sessionUser } = useAuth();

  return (
    <Stack
      screenOptions={{
        headerShown: false,
      }}
    >
      <Stack.Protected
        guard={
          sessionUser?.role === UserRole.ADMIN ||
          sessionUser?.role === UserRole.INSURANCE_BROKER
        }
      >
        <Stack.Screen name="(admin)" />
      </Stack.Protected>
      <Stack.Protected guard={sessionUser?.role === UserRole.USER}>
        <Stack.Screen name="(collaborator)" />
      </Stack.Protected>
      <Stack.Protected guard={sessionUser?.role === UserRole.CUSTOMER}>
        <Stack.Screen name="(customer)" />
      </Stack.Protected>
    </Stack>
  );
}
