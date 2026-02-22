import { DarkTheme, DefaultTheme, ThemeProvider } from '@react-navigation/native';
import { LogBox, useColorScheme } from 'react-native';
import { SplitView } from 'expo-router/unstable-split-view';
import { MailProvider } from '@/store/mail-context';
import MessageList from '@/components/message-list';

LogBox.ignoreAllLogs(true);

export default function RootLayout() {
  const colorScheme = useColorScheme();
  return (
    <ThemeProvider value={colorScheme === 'dark' ? DarkTheme : DefaultTheme}>
      <MailProvider>
        <SplitView
          columnMetrics={{
            maximumInspectorColumnWidth: 800
          }}
          displayModeButtonVisibility="never"
          preferredDisplayMode="oneBesideSecondary"
          preferredSplitBehavior="tile"
          orientation="all"
        >
          <SplitView.Column />
          <SplitView.Column>
            <MessageList />
          </SplitView.Column>
        </SplitView>
      </MailProvider>
    </ThemeProvider>
  );
}
