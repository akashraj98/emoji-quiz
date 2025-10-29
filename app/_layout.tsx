import { DarkTheme, DefaultTheme, ThemeProvider } from '@react-navigation/native';
import { Stack } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import 'react-native-reanimated';
import { GameProvider } from '../hooks/useGameState';

import { useColorScheme } from '@/hooks/use-color-scheme';
import { ProgressProvider } from '@/hooks/useProgress';

export const unstable_settings = {
  anchor: '(tabs)',
};

export default function RootLayout() {
  const colorScheme = useColorScheme();

  return (
    <ProgressProvider>
      <GameProvider>
        <ThemeProvider value={colorScheme === 'dark' ? DarkTheme : DefaultTheme}>
          <Stack>
            <Stack.Screen name="(tabs)" options={{ headerShown: false }} />
            <Stack.Screen 
              name="game" 
              options={{ 
                headerShown: false,
                presentation: 'card',
                gestureEnabled: false // Prevent swipe back to avoid accidental navigation
              }} 
            />
            <Stack.Screen 
              name="results" 
              options={{ 
                headerShown: false,
                presentation: 'card',
                gestureEnabled: false // Prevent swipe back since game is complete
              }} 
            />
            <Stack.Screen name="modal" options={{ presentation: 'modal', title: 'Modal' }} />
          </Stack>
          <StatusBar style="auto" />
        </ThemeProvider>
      </GameProvider>
    </ProgressProvider>
  );
}
