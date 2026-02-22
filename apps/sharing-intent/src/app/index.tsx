import { Stack, Color } from 'expo-router';
import { View, Text } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { SymbolView } from 'expo-symbols';

export default function HomePage() {
  const insets = useSafeAreaInsets();

  return (
    <>
      <Stack.Screen options={{ title: 'Share' }} />

      <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center', paddingBottom: insets.bottom }}>
        <View
          style={{
            width: 80,
            height: 80,
            borderRadius: 40,
            backgroundColor: Color.ios.systemGray5,
            justifyContent: 'center',
            alignItems: 'center',
            marginBottom: 20,
          }}
        >
          <SymbolView
            name="photo.on.rectangle.angled"
            size={36}
            tintColor={Color.ios.secondaryLabel as string}
          />
        </View>

        <Text
          style={{
            fontSize: 22,
            fontWeight: '700',
            color: Color.ios.label as string,
            marginBottom: 8,
          }}
        >
          No Shared Images
        </Text>

        <Text
          style={{
            fontSize: 15,
            color: Color.ios.secondaryLabel as string,
            textAlign: 'center',
            lineHeight: 22,
            maxWidth: 280,
            marginBottom: 32,
          }}
        >
          Share an image from Photos or another app to start creating a post.
        </Text>

        <View
          style={{
            flexDirection: 'row',
            alignItems: 'center',
            gap: 8,
            backgroundColor: Color.ios.systemGray6,
            paddingHorizontal: 20,
            paddingVertical: 12,
            borderRadius: 12,
            borderCurve: 'continuous',
          }}
        >
          <Text style={{ fontSize: 14, color: Color.ios.secondaryLabel as string }}>
            Tap
          </Text>
          <View
            style={{
              width: 28,
              height: 28,
              borderRadius: 6,
              borderCurve: 'continuous',
              backgroundColor: Color.ios.systemBlue as string,
              justifyContent: 'center',
              alignItems: 'center',
            }}
          >
            <SymbolView name="square.and.arrow.up" size={14} tintColor="#fff" weight="semibold" />
          </View>
          <Text style={{ fontSize: 14, color: Color.ios.secondaryLabel as string }}>
            in any app to share here
          </Text>
        </View>
      </View>
    </>
  );
}
