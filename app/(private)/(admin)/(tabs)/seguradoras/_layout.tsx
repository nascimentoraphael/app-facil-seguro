import { Stack } from 'expo-router';

export default function SeguradorasLayout() {
  return (
    <Stack screenOptions={{ headerShown: false }}>
      <Stack.Screen name="index" />
      <Stack.Screen name="[insurerId]" />
      <Stack.Screen name="create-seguradora" />
      <Stack.Screen name="edit-seguradora" />
      <Stack.Screen name="tipos" />
      <Stack.Screen name="nova-tipo" />
      <Stack.Screen name="tipo-detalhe" />
    </Stack>
  );
}
