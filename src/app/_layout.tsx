import { Stack } from 'expo-router';

import { Colors } from '@/constants/theme';

// Root layout: a Stack.
// - "(tabs)" holds the Home / Explore tab screens (no Stack header, the tabs have their own UI).
// - "category/[id]" is pushed on top of the tabs when a category card is tapped.
export default function RootLayout() {
  return (
    <Stack
      screenOptions={{
        headerStyle: { backgroundColor: Colors.paper },
        headerTintColor: Colors.ink,
        headerTitleStyle: { fontWeight: '800' },
        headerShadowVisible: false,
        contentStyle: { backgroundColor: Colors.paper },
      }}>
      <Stack.Screen name="(tabs)" options={{ headerShown: false }} />
      <Stack.Screen name="category/[id]" options={{ headerBackTitle: 'Home' }} />
    </Stack>
  );
}
