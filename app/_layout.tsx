import { DarkTheme, DefaultTheme, ThemeProvider } from '@react-navigation/native';
import { Stack, useRouter } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import 'react-native-reanimated';
import React, { useEffect } from 'react';

import { useColorScheme } from '@/hooks/use-color-scheme';
import { SetupProvider, useSetupContext } from '@/context/SetupContext';

export const unstable_settings = {
  anchor: '(tabs)',
};

// Component that handles initial redirection based on context state
function InitialLayout() {
  const router = useRouter();
  const { profileSummary } = useSetupContext();
  const [isMounted, setIsMounted] = React.useState(false);

  useEffect(() => {
    setIsMounted(true);
  }, []);

  useEffect(() => {
    if (isMounted) {
      if (!profileSummary) {
         // This logic is a bit simplistic. In a real app we'd check if user has completed onboarding properly
         // For now, if no profile summary, we assume new user.
         // However, since state is not persisted in this refactor (it's in Context which resets on reload),
         // this will always redirect to welcome on full reload.
         router.replace('/welcome');
      } else {
         router.replace('/(tabs)');
      }
    }
  }, [isMounted, profileSummary]);

  return (
      <Stack>
        <Stack.Screen name="(tabs)" options={{ headerShown: false }} />
        <Stack.Screen name="welcome" options={{ headerShown: false }} />
        <Stack.Screen name="setup/basic" options={{ headerShown: false }} />
        <Stack.Screen name="setup/gender" options={{ headerShown: false }} />
        <Stack.Screen name="setup/zodiac" options={{ headerShown: false }} />
        <Stack.Screen name="setup/red-flags" options={{ headerShown: false }} />
        <Stack.Screen name="setup/green-flags" options={{ headerShown: false }} />
        <Stack.Screen name="setup/scenario" options={{ headerShown: false }} />
        <Stack.Screen name="setup/summary" options={{ headerShown: false }} />
        <Stack.Screen name="profile/[id]" options={{ headerShown: false }} />
        <Stack.Screen name="chat/[id]" options={{ headerShown: false }} />
        <Stack.Screen name="chat/icebreaker/[id]" options={{ headerShown: false }} />
        <Stack.Screen name="dating" options={{ headerShown: false }} />
        <Stack.Screen name="modal" options={{ presentation: 'modal', title: 'Modal' }} />
      </Stack>
  );
}

export default function RootLayout() {
  const colorScheme = useColorScheme();

  return (
    <ThemeProvider value={colorScheme === 'dark' ? DarkTheme : DefaultTheme}>
      <SetupProvider>
        <InitialLayout />
      </SetupProvider>
      <StatusBar style="auto" />
    </ThemeProvider>
  );
}
