import { Stack } from 'expo-router';
import { StatusBar } from 'expo-status-bar';

export default function RootLayout() {
  return (
    <>
      <StatusBar style="light" />
      {/* Home draws its own header, so the Stack's default one is hidden. */}
      <Stack screenOptions={{ headerShown: false }} />
    </>
  );
}
