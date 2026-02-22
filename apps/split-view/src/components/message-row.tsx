import { View, Text, Pressable } from 'react-native';
import { Color } from 'expo-router';
import type { Email } from '@/data/emails';

type Props = {
  email: Email;
  isSelected: boolean;
  onPress: () => void;
};

export default function MessageRow({ email, isSelected, onPress }: Props) {
  const bg = isSelected
    ? Color.ios.systemIndigo
    : 'transparent';
  const secondary = isSelected
    ? Color.ios.secondaryLabel
    : Color.ios.lightText

  return (
    <Pressable onPress={onPress}>
      <View
        style={{
          backgroundColor: bg,
          borderBottomWidth: 0.5,
          borderBottomColor: Color.ios.separator,
          padding: 8,
          flexDirection: 'row',
          alignItems: 'flex-start',
          borderRadius: 16,
          flex: 1,
        }}
      >
        <View
          style={{
            width: 40,
            height: 40,
            borderRadius: 20,
            backgroundColor: email.from.color,
            alignItems: 'center',
            justifyContent: 'center',
          }}
        >
          <Text style={{ color: Color.ios.label, fontWeight: '700', fontSize: 14 }}>
            {email.from.initials}
          </Text>
        </View>

        <View style={{ gap: 3, paddingLeft: 16, paddingRight: 50 }}>
          <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'baseline' }}>
            <Text
              style={{
                fontSize: 15,
                fontWeight: email.isRead ? '400' : '600',
                color: Color.ios.label,
                flexShrink: 1,
              }}
              numberOfLines={1}
            >
              {email.from.name}
            </Text>
            <View style={{ flexDirection: 'row', alignItems: 'center', gap: 4 }}>
              {email.isStarred && (
                <Text style={{ fontSize: 11, color: '#FF9500' }}>★</Text>
              )}
              <Text style={{ fontSize: 12, color: secondary }}>{email.time}</Text>
            </View>
          </View>

          <Text
            style={{
              fontSize: 14,
              fontWeight: email.isRead ? '400' : '500',
              overflowX: 'hidden',
              color: Color.ios.label,
              flexShrink: 1,
            }}
            numberOfLines={1}
          >
            {email.subject}
          </Text>

          <Text
            style={{
              fontSize: 13,
              color: Color.ios.lightText,
              overflowX: 'hidden',
            }}
            numberOfLines={2}
          >
            {email.preview}
          </Text>
        </View>
      </View>
    </Pressable>
  );
}
