import { Stack } from 'expo-router';
import { FavoritesProvider } from '../src/features/favorites/FavoritesContext';

export default function RootLayout() {
  return (
    <FavoritesProvider>
      <Stack
        initialRouteName="index"
        screenOptions={{
          contentStyle: { backgroundColor: '#f8fafc' },
          headerStyle: { backgroundColor: '#0f172a' },
          headerTintColor: '#ffffff',
          headerTitleStyle: { fontWeight: '600' },
        }}
      >
        <Stack.Screen name="index" options={{ title: 'Catalog Dashboard' }} />
        <Stack.Screen name="people/index" options={{ title: 'Team Directory' }} />
        <Stack.Screen name="people/[id]" options={{ title: 'Profile' }} />
        <Stack.Screen name="settings" options={{ title: 'Settings' }} />
        <Stack.Screen name="+not-found" options={{ title: 'Page Not Found' }} />
      </Stack>
    </FavoritesProvider>
  );
}

