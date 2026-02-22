import { Canvas, Path, LinearGradient, DashPathEffect, Skia, useFont, vec } from '@shopify/react-native-skia';
import { LeagueScript_400Regular } from '@expo-google-fonts/league-script';
import { Color } from 'expo-router';
import { useEffect, useMemo } from 'react';
import { View, useWindowDimensions, useColorScheme } from 'react-native';
import { useDerivedValue, useSharedValue, withTiming, withDelay, withRepeat, Easing } from 'react-native-reanimated';

/** Reorder contours left-to-right by their leftmost x coordinate. */
function reorderContoursLTR(path: ReturnType<typeof Skia.Path.Make>) {
  const iter = Skia.ContourMeasureIter(path, false, 1);
  const contours: { segment: ReturnType<typeof Skia.Path.Make>; minX: number; length: number }[] = [];

  let contour = iter.next();
  while (contour) {
    const len = contour.length();
    const segment = contour.getSegment(0, len, true);

    // Find leftmost x of this contour
    let minX = Infinity;
    for (let d = 0; d <= len; d += Math.max(1, len / 20)) {
      const [pos] = contour.getPosTan(d);
      if (pos.x < minX) minX = pos.x;
    }

    contours.push({ segment, minX, length: len });
    contour = iter.next();
  }

  // Sort by leftmost x
  contours.sort((a, b) => a.minX - b.minX);

  // Reassemble into a single path
  const sorted = Skia.Path.Make();
  let totalLength = 0;
  for (const c of contours) {
    sorted.addPath(c.segment);
    totalLength += c.length;
  }

  return { path: sorted, totalLength };
}

function makeBonjourPath(font: ReturnType<typeof useFont>, screenWidth: number) {
  if (!font) return null;

  const text = 'bonjour';
  const textPath = Skia.Path.MakeFromText(text, 0, font.getSize(), font);
  if (!textPath) return null;

  const bounds = textPath.getBounds();
  const padding = 32;
  const availableWidth = screenWidth - padding * 2;
  const scale = availableWidth / bounds.width;
  const scaledHeight = bounds.height * scale;

  const matrix = Skia.Matrix();
  matrix.translate(padding - bounds.x * scale, -bounds.y * scale);
  matrix.scale(scale, scale);
  textPath.transform(matrix);

  // Reorder contours left-to-right for proper tracing order
  const { path: sortedPath, totalLength } = reorderContoursLTR(textPath);

  return { path: sortedPath, height: scaledHeight, totalLength };
}

const COLORS = ['#5B9BD5', '#9B7EC8', '#D4708F', '#D4956B', '#5B9BD5'];

export default function HomePage() {
  const { width } = useWindowDimensions();
  const colorScheme = useColorScheme();
  const progress = useSharedValue(0);
  const shimmer = useSharedValue(0);
  const font = useFont(LeagueScript_400Regular, 72);

  const result = useMemo(() => makeBonjourPath(font, width), [font, width]);
  const canvasHeight = result ? result.height + 80 : 0;
  const totalLength = result?.totalLength ?? 1;

  const dashPhase = useDerivedValue(() => {
    return totalLength * (1 - progress.value);
  });

  const dashIntervals = useMemo(() => [totalLength, totalLength], [totalLength]);

  // Shimmer: shift gradient start/end horizontally over time
  const gradientStart = useDerivedValue(() => {
    const offset = shimmer.value * width;
    return vec(-offset, 0);
  });

  const gradientEnd = useDerivedValue(() => {
    const offset = shimmer.value * width;
    return vec(width - offset, canvasHeight * 0.4);
  });

  const glowGradientEnd = useDerivedValue(() => {
    const offset = shimmer.value * width;
    return vec(width - offset, canvasHeight);
  });

  useEffect(() => {
    if (!font) return;
    progress.value = 0;
    progress.value = withDelay(
      400,
      withTiming(1, {
        duration: 7000,
        easing: Easing.linear,
      })
    );

    // Continuous shimmer loop
    shimmer.value = 0;
    shimmer.value = withDelay(
      1000,
      withRepeat(
        withTiming(1, { duration: 7000, easing: Easing.inOut(Easing.ease) }),
        -1,
        true
      )
    );
  }, [font]);

  const isDark = colorScheme === 'dark';

  if (!result) return null;

  return (
    <View
      style={{
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
        backgroundColor: isDark ? '#000' : (Color.ios.systemBackground as string),
      }}
    >
      <Canvas style={{ width, height: canvasHeight }}>
        {/* Soft glow */}
        <Path
          path={result.path}
          style="stroke"
          strokeWidth={10}
          strokeCap="round"
          strokeJoin="round"
          opacity={0.18}
        >
          <LinearGradient
            start={gradientStart}
            end={glowGradientEnd}
            colors={COLORS}
          />
          <DashPathEffect intervals={dashIntervals} phase={dashPhase} />
        </Path>

        {/* Main stroke */}
        <Path
          path={result.path}
          style="stroke"
          strokeWidth={4.5}
          strokeCap="round"
          strokeJoin="round"
        >
          <LinearGradient
            start={gradientStart}
            end={gradientEnd}
            colors={COLORS}
          />
          <DashPathEffect intervals={dashIntervals} phase={dashPhase} />
        </Path>
      </Canvas>
    </View>
  );
}
