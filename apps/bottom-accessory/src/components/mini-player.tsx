import { View, Text, Pressable, useColorScheme } from 'react-native';
import { Image } from 'expo-image';
import { SymbolView } from 'expo-symbols';
import { Color, useRouter } from 'expo-router';
import { NativeTabs } from 'expo-router/unstable-native-tabs';
import { useEffect } from 'react';
import Animated, { useSharedValue, useAnimatedStyle, withRepeat, withTiming, Easing } from 'react-native-reanimated';
import { CURRENT_TRACK } from '../data/music';

export default function MiniPlayer() {
  const placement = NativeTabs.BottomAccessory.usePlacement();
  const router = useRouter();
  const colorScheme = useColorScheme();
  const isDark = colorScheme === 'dark';
  const fg = isDark ? '#fff' : '#000';

  const progress = useSharedValue(0.35);

  useEffect(() => {
    progress.value = 0.35;
    progress.value = withRepeat(
      withTiming(1, { duration: (CURRENT_TRACK.duration * 1000) * 0.65, easing: Easing.linear }),
      -1,
      false
    );
  }, []);

  const progressStyle = useAnimatedStyle(() => ({
    width: `${progress.value * 100}%`,
  }));

  const openNowPlaying = () => router.push('/now-playing');

  if (placement === 'inline') {
    return (
      <Pressable onPress={openNowPlaying} style={{ flexDirection: 'row', alignItems: 'center', gap: 8, padding: 8 }}>
        <Image
          source={{ uri: CURRENT_TRACK.artwork }}
          style={{ width: 32, height: 32, borderRadius: 6 }}
        />
        <Text style={{ color: fg, fontSize: 13, fontWeight: '600', flex: 1 }} numberOfLines={1}>
          {CURRENT_TRACK.title}
        </Text>
        <Pressable hitSlop={8} onPress={(e) => e.stopPropagation()}>
          <SymbolView name="pause.fill" size={16} tintColor={fg} />
        </Pressable>
      </Pressable>
    );
  }

  return (
    <Pressable onPress={openNowPlaying} style={{ flexDirection: 'row', alignItems: 'center', gap: 12, paddingVertical: 8, paddingHorizontal: 16 }}>
      <Image
        source={{ uri: CURRENT_TRACK.artwork }}
        style={{ aspectRatio: 1, height: '100%', borderRadius: 8 }}
      />

      <View style={{ flex: 1 }}>
        <Text style={{ color: fg, fontSize: 15, fontWeight: '600' }} numberOfLines={1}>
          {CURRENT_TRACK.title}
        </Text>
        <Text style={{ color: Color.ios.secondaryLabel as string, fontSize: 13 }} numberOfLines={1}>
          {CURRENT_TRACK.artist}
        </Text>
      </View>

      <Pressable hitSlop={8}>
        <SymbolView name="pause.fill" size={22} tintColor={fg} />
      </Pressable>

      <Pressable hitSlop={8}>
        <SymbolView name="forward.fill" size={22} tintColor={fg} />
      </Pressable>
    </Pressable>
  );
}
