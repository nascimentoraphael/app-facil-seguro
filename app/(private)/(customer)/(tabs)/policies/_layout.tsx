import { Stack } from 'expo-router';

export default function PoliciesLayout() {
  return (
    <Stack screenOptions={{ headerShown: false }}>
      <Stack.Screen name="index" />
      <Stack.Screen name="[policyId]" />
      <Stack.Screen name="create-policy" />
      <Stack.Screen name="edit-policy" />
    </Stack>
  );
}
