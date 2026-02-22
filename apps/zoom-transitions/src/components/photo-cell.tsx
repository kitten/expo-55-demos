import { useEffect, useState } from 'react';
import { Link } from 'expo-router';
import { Pressable, useWindowDimensions } from 'react-native';
import { Image } from 'expo-image';
import { getFullUri, getThumbUri, type Photo } from '@/data/photos';

const COLUMNS = 3;
const GAP = 2;

export default function PhotoCell({ photo }: { photo: Photo }) {
  const { width } = useWindowDimensions();
  const [size, setSize] = useState<{ width: number; height: number } | null>(null);
  const thumbSize = (width - GAP * (COLUMNS - 1)) / COLUMNS;
  const previewHeight = (1200 / 1600) * width;

  useEffect(() => {
    Image.prefetch(getFullUri(photo.seed));
  }, [photo]);

  return (
    <Link
      asChild
      href={{
        pathname: `/photo/[id]`,
        params: { id: photo.id, width: size?.width, height: size?.height },
      }}
    >
      <Link.Trigger withAppleZoom>
        <Pressable style={{ width: thumbSize, height: thumbSize }}>
          <Image
            source={{ uri: getThumbUri(photo.seed) }}
            style={{ width: thumbSize, height: thumbSize, borderRadius: 2 }}
            contentFit="cover"
            recyclingKey={photo.id}
            onLoad={e => setSize({ width: e.source.width, height: e.source.height })}
          />
        </Pressable>
      </Link.Trigger>
      <Link.Preview style={{ width, height: previewHeight }}>
        <Image
          source={{ uri: getFullUri(photo.seed) }}
          style={{ width: '100%', height: '100%' }}
          contentFit="cover"
          recyclingKey={photo.id}
        />
      </Link.Preview>
      <Link.Menu>
        <Link.MenuAction
          icon="square.and.arrow.up"
          children="Share"
        />
        <Link.MenuAction
          icon="trash"
          destructive
          children="Delete"
        />
      </Link.Menu>
    </Link>
  );
}
