import { PublicScreenTemplate } from '@/presentation/atomic/templates';
import { Slot } from 'expo-router';

export default function PublicLayout() {
  return (
    <PublicScreenTemplate>
      <Slot />
    </PublicScreenTemplate>
  );
}
