import { View, Text, ScrollView } from 'react-native';
import { useLocalSearchParams, Color } from 'expo-router';
import { EMAILS } from '@/data/emails';

export default function MessageDetail() {
  const { id } = useLocalSearchParams<{ id: string }>();

  const email = EMAILS.find((e) => e.id === id);
  if (!email) {
    return null;
  }

  return (
    <>
      <ScrollView
        contentInsetAdjustmentBehavior="automatic"
        contentContainerStyle={{ padding: 20, gap: 16 }}
      >
        {/* Subject */}
        <Text style={{ fontSize: 22, fontWeight: '700', color: Color.ios.label, lineHeight: 28 }}>
          {email.subject}
        </Text>

        {/* Sender card */}
        <View
          style={{
            backgroundColor: Color.ios.secondarySystemFill,
            borderRadius: 14,
            borderCurve: 'continuous',
            padding: 14,
            gap: 10,
          }}
        >
          <View style={{ flexDirection: 'row', alignItems: 'center', gap: 12 }}>
            <View
              style={{
                width: 44,
                height: 44,
                borderRadius: 22,
                backgroundColor: email.from.color,
                alignItems: 'center',
                justifyContent: 'center',
              }}
            >
              <Text style={{ color: '#fff', fontWeight: '700', fontSize: 16 }}>
                {email.from.initials}
              </Text>
            </View>
            <View style={{ flex: 1 }}>
              <Text style={{ fontSize: 15, fontWeight: '600', color: Color.ios.label }}>
                {email.from.name}
              </Text>
              <Text style={{ fontSize: 13, color: Color.ios.lightText }}>{email.from.email}</Text>
            </View>
            <View style={{ alignItems: 'flex-end', gap: 2 }}>
              <Text style={{ fontSize: 13, color: Color.ios.lightText }}>{email.date}</Text>
              <Text style={{ fontSize: 12, color: Color.ios.lightText }}>{email.time}</Text>
            </View>
          </View>

          <View style={{ height: 0.5, backgroundColor: Color.ios.separator }} />

          <View style={{ gap: 4 }}>
            <View style={{ flexDirection: 'row', gap: 6 }}>
              <Text style={{ fontSize: 13, color: Color.ios.lightText, width: 22 }}>To</Text>
              <Text style={{ fontSize: 13, color: Color.ios.label, flex: 1 }}>{email.to}</Text>
            </View>
            {email.cc && (
              <View style={{ flexDirection: 'row', gap: 6 }}>
                <Text style={{ fontSize: 13, color: Color.ios.lightText, width: 22 }}>Cc</Text>
                <Text style={{ fontSize: 13, color: Color.ios.label, flex: 1 }}>{email.cc}</Text>
              </View>
            )}
          </View>

          {/* Flags row */}
          <View style={{ flexDirection: 'row', gap: 8 }}>
            {email.isStarred && (
              <View
                style={{
                  backgroundColor: '#FF950020',
                  borderRadius: 6,
                  paddingHorizontal: 8,
                  paddingVertical: 3,
                }}
              >
                <Text style={{ fontSize: 12, color: '#FF9500', fontWeight: '500' }}>★ Starred</Text>
              </View>
            )}
            {email.hasAttachment && (
              <View
                style={{
                  backgroundColor: '#007AFF20',
                  borderRadius: 6,
                  paddingHorizontal: 8,
                  paddingVertical: 3,
                }}
              >
                <Text style={{ fontSize: 12, color: '#007AFF', fontWeight: '500' }}>Attachment</Text>
              </View>
            )}
            {!email.isRead && (
              <View
                style={{
                  backgroundColor: '#34C75920',
                  borderRadius: 6,
                  paddingHorizontal: 8,
                  paddingVertical: 3,
                }}
              >
                <Text style={{ fontSize: 12, color: '#34C759', fontWeight: '500' }}>Unread</Text>
              </View>
            )}
          </View>
        </View>

        {/* Body */}
        <View
          style={{
            backgroundColor: Color.ios.secondarySystemFill,
            borderRadius: 14,
            borderCurve: 'continuous',
            padding: 16,
          }}
        >
          <Text style={{ fontSize: 15, color: Color.ios.label, lineHeight: 24 }}>{email.body}</Text>
        </View>
      </ScrollView>
    </>
  );
}
