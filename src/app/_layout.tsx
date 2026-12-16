import { useFonts } from 'expo-font';
import { Stack } from 'expo-router';
import * as SplashScreen from 'expo-splash-screen';
import { StatusBar } from 'expo-status-bar';
import { useEffect } from 'react';
import { StyleSheet, View } from 'react-native';
import { GestureHandlerRootView } from 'react-native-gesture-handler';
import { SafeAreaView } from 'react-native-safe-area-context';

import { AppProvider } from '@/state';
import { colors, shared } from '@/theme';

SplashScreen.preventAutoHideAsync();

export default function RootLayout() {
  const [loaded, error] = useFonts({
    PlayfairDisplay: require('@/assets/fonts/PlayfairDisplay-Bold.ttf'),
    Inter: require('@/assets/fonts/Inter-Medium.ttf'),
  });
  useEffect(() => {
    if (loaded || error) SplashScreen.hide();
  }, [loaded, error]);

  if (!loaded && !error) return null;
  return (
    <GestureHandlerRootView style={styles.canvas}>
      <StatusBar style="dark" />
      <View style={styles.app}>
        <SafeAreaView style={shared.screen}>
          <AppProvider>
            <Stack screenOptions={{
              headerShown: false,
              contentStyle: { backgroundColor: colors.cream },
            }} />
          </AppProvider>
        </SafeAreaView>
      </View>
    </GestureHandlerRootView>
  );
}

const styles = StyleSheet.create({
  canvas: { flex: 1, alignItems: 'center', backgroundColor: '#EADBCD' },
  app: { flex: 1, maxWidth: 600, width: '100%' },
});
