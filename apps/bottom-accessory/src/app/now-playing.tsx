import { View, Text, Pressable, useColorScheme, useWindowDimensions } from 'react-native';
import { Image } from 'expo-image';
import { SymbolView } from 'expo-symbols';
import { Color, useRouter } from 'expo-router';
import { useEffect } from 'react';
import Animated, { useSharedValue, useAnimatedStyle, withRepeat, withTiming, Easing, useDerivedValue } from 'react-native-reanimated';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { CURRENT_TRACK } from '../data/music';

function formatTime(seconds: number) {
  const m = Math.floor(seconds / 60);
  const s = Math.floor(seconds % 60);
  return `${m}:${s.toString().padStart(2, '0')}`;
}

export default function NowPlayingScreen() {
  const router = useRouter();
  const { width } = useWindowDimensions();
  const insets = useSafeAreaInsets();
  const isDark = useColorScheme() === 'dark';
  const fg = isDark ? '#fff' : '#000';
  const secondary = Color.ios.secondaryLabel as string;
  const artworkSize = width - 64;

  const progress = useSharedValue(0.35);

  useEffect(() => {
    progress.value = 0.35;
    progress.value = withRepeat(
      withTiming(1, { duration: CURRENT_TRACK.duration * 1000 * 0.65, easing: Easing.linear }),
      -1,
      false,
    );
  }, []);

  const progressBarStyle = useAnimatedStyle(() => ({
    width: `${progress.value * 100}%`,
  }));

  const currentTime = useDerivedValue(() => progress.value * CURRENT_TRACK.duration);

  return (
    <View
      style={{
        flex: 1,
        backgroundColor: isDark ? '#000' : '#fff',
        paddingTop: insets.top + 8,
        paddingBottom: insets.bottom,
        paddingHorizontal: 32,
      }}
    >
      {/* Grabber */}
      <View style={{ alignItems: 'center', marginBottom: 24 }}>
        <Pressable onPress={() => router.back()} hitSlop={16}>
          <View
            style={{
              width: 36,
              height: 5,
              borderRadius: 2.5,
              backgroundColor: isDark ? 'rgba(255,255,255,0.3)' : 'rgba(0,0,0,0.2)',
            }}
          />
        </Pressable>
      </View>

      {/* Artwork */}
      <View style={{ alignItems: 'center', marginBottom: 32 }}>
        <Image
          source={{ uri: CURRENT_TRACK.artwork }}
          style={{
            width: artworkSize,
            height: artworkSize,
            borderRadius: 12,
          }}
        />
      </View>

      {/* Track Info */}
      <View style={{ flexDirection: 'row', alignItems: 'center', marginBottom: 24 }}>
        <View style={{ flex: 1 }}>
          <Text style={{ fontSize: 22, fontWeight: '700', color: fg }} numberOfLines={1}>
            {CURRENT_TRACK.title}
          </Text>
          <Text style={{ fontSize: 18, color: Color.ios.systemRed as string, marginTop: 2 }} numberOfLines={1}>
            {CURRENT_TRACK.artist}
          </Text>
        </View>
        <Pressable hitSlop={12}>
          <SymbolView name="ellipsis.circle" size={26} tintColor={secondary} />
        </Pressable>
      </View>

      {/* Progress Bar */}
      <View style={{ marginBottom: 8 }}>
        <View style={{ height: 4, backgroundColor: isDark ? 'rgba(255,255,255,0.15)' : 'rgba(0,0,0,0.1)', borderRadius: 2 }}>
          <Animated.View
            style={[
              { height: 4, backgroundColor: fg, borderRadius: 2 },
              progressBarStyle,
            ]}
          />
        </View>
        <View style={{ flexDirection: 'row', justifyContent: 'space-between', marginTop: 6 }}>
          <Animated.Text style={{ fontSize: 12, color: secondary, fontVariant: ['tabular-nums'] }}>
            {formatTime(CURRENT_TRACK.duration * 0.35)}
          </Animated.Text>
          <Text style={{ fontSize: 12, color: secondary, fontVariant: ['tabular-nums'] }}>
            -{formatTime(CURRENT_TRACK.duration * 0.65)}
          </Text>
        </View>
      </View>

      {/* Controls */}
      <View style={{ flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: 40, marginTop: 16 }}>
        <Pressable hitSlop={12}>
          <SymbolView name="backward.fill" size={34} tintColor={fg} />
        </Pressable>
        <Pressable hitSlop={12}>
          <SymbolView name="pause.fill" size={44} tintColor={fg} />
        </Pressable>
        <Pressable hitSlop={12}>
          <SymbolView name="forward.fill" size={34} tintColor={fg} />
        </Pressable>
      </View>

      {/* Volume */}
      <View style={{ flexDirection: 'row', alignItems: 'center', gap: 10, marginTop: 32 }}>
        <SymbolView name="speaker.fill" size={14} tintColor={secondary} />
        <View style={{ flex: 1, height: 4, backgroundColor: isDark ? 'rgba(255,255,255,0.15)' : 'rgba(0,0,0,0.1)', borderRadius: 2 }}>
          <View style={{ width: '65%', height: 4, backgroundColor: isDark ? 'rgba(255,255,255,0.4)' : 'rgba(0,0,0,0.3)', borderRadius: 2 }} />
        </View>
        <SymbolView name="speaker.wave.3.fill" size={14} tintColor={secondary} />
      </View>

      {/* Bottom Actions */}
      <View style={{ flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: 48, marginTop: 24 }}>
        <Pressable hitSlop={12}>
          <SymbolView name="quote.bubble" size={22} tintColor={secondary} />
        </Pressable>
        <Pressable hitSlop={12}>
          <SymbolView name="airplayaudio" size={22} tintColor={secondary} />
        </Pressable>
        <Pressable hitSlop={12}>
          <SymbolView name="list.bullet" size={22} tintColor={secondary} />
        </Pressable>
      </View>
    </View>
  );
}
