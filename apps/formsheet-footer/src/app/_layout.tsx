import { DarkTheme, DefaultTheme, ThemeProvider } from '@react-navigation/native';
import { StatusBar } from 'expo-status-bar';
import { LogBox, useColorScheme } from 'react-native';
import { Stack } from 'expo-router';

import SheetFooter from '../components/SheetFooter';

LogBox.ignoreAllLogs(true);

export default function RootLayout() {
  const colorScheme = useColorScheme();
  return (
    <>
      <ThemeProvider value={colorScheme === 'dark' ? DarkTheme : DefaultTheme}>
        <Stack screenOptions={{ headerShown: false }}>
          <Stack.Screen name="index" options={{ title: '' }} />
          <Stack.Screen
            name="sheet"
            options={{
              presentation: 'formSheet',
              sheetAllowedDetents: [0.1, 0.4, 1],
              sheetInitialDetentIndex: 1,
              sheetCornerRadius: 36,
              sheetElevation: 64,
              sheetLargestUndimmedDetentIndex: 1,
              unstable_sheetFooter: () => <SheetFooter />,
            }}
          />
        </Stack>
      </ThemeProvider>
      <StatusBar style={colorScheme === 'dark' ? 'light' : 'dark'} />
    </>
  );
}
