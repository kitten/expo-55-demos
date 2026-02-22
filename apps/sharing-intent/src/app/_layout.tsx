import { DarkTheme, DefaultTheme, ThemeProvider } from '@react-navigation/native';
import { LogBox, useColorScheme } from 'react-native';
import { Stack } from 'expo-router';

LogBox.ignoreAllLogs(true);

export default function RootLayout() {
  const colorScheme = useColorScheme();
  return (
    <ThemeProvider value={colorScheme === 'dark' ? DarkTheme : DefaultTheme}>
      <Stack
        screenOptions={{
          headerLargeTitle: true,
          headerLargeStyle: { backgroundColor: 'transparent' },
          headerStyle: { backgroundColor: 'transparent' },
          headerTransparent: true,
          headerBlurEffect: 'none',
        }}
      >
        <Stack.Screen
          name="expo-sharing"
          options={{
            title: 'New Post',
            headerLargeTitle: false,
          }}
        />
      </Stack>
    </ThemeProvider>
  );
}
