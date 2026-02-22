import { View, Text, FlatList, useColorScheme } from 'react-native';
import { EMAILS, MAILBOXES } from '@/data/emails';
import { useMail } from '@/store/mail-context';
import MessageRow from '@/components/message-row';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Color, router, useGlobalSearchParams } from 'expo-router';

export default function MessageList() {
  const scheme = useColorScheme();
  const isDark = scheme === 'dark';
  const { selectedMailboxId } = useMail();

  const { id } = useGlobalSearchParams<{ id?: string }>();
  const selectedEmailId = id || null;

  const text = isDark ? '#FFFFFF' : '#000000';
  const secondary = isDark ? '#8E8E93' : '#6C6C70';

  const mailbox = MAILBOXES.find((m) => m.id === selectedMailboxId)!;
  const emails = EMAILS.filter((e) => e.mailboxId === selectedMailboxId);
  const unreadCount = emails.filter((e) => !e.isRead).length;

  const onSelect = (id: string) => {
    if (!selectedEmailId || id !== selectedEmailId) {
      router.push(`/message/${id}`);
    } else {
      router.replace('/');
    }
  };

  return (
    <SafeAreaView edges={{ top: 'additive', bottom: 'off' }}>
      {/* Header */}
      <View
        style={{
          paddingHorizontal: 16,
          paddingBottom: 16,
          borderBottomWidth: 0.5,
          borderBottomColor: Color.ios.separator,
          gap: 2,
        }}
      >
        <Text style={{ fontSize: 26, fontWeight: '700', color: text }}>{mailbox.name}</Text>
        <Text style={{ fontSize: 13, color: secondary }}>
          {emails.length} {emails.length === 1 ? 'message' : 'messages'}
          {unreadCount > 0 ? ` · ${unreadCount} unread` : ''}
        </Text>
      </View>

      <FlatList
        data={emails}
        keyExtractor={(item) => item.id}
        automaticallyAdjustContentInsets
        contentContainerStyle={{ padding: 16 }}
        renderItem={({ item }) => (
          <MessageRow
            email={item}
            isSelected={item.id === selectedEmailId}
            onPress={() => onSelect(item.id)}
          />
        )}
      />
    </SafeAreaView>
  );
}
