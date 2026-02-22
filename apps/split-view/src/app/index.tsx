import { View, Text } from 'react-native';
import { Color } from 'expo-router';

export default function MessageListPage() {
  return (
    <View style={{ flex: 1, alignItems: 'center', justifyContent: 'center', gap: 12 }}>
      <Text style={{ fontSize: 20, fontWeight: '600', color: Color.ios.label }}>No Message Selected</Text>
      <Text style={{ fontSize: 15, color: Color.ios.lightText, textAlign: 'center', paddingHorizontal: 40 }}>
        Choose a message from the list to read it here.
      </Text>
    </View>
  );
}
