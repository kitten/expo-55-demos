import { Link, useLocalSearchParams } from 'expo-router';
import { View } from 'react-native';
import { Image } from 'expo-image';
import { PHOTOS, getFullUri } from '@/data/photos';

export default function PhotoDetailPage() {
  const { id } = useLocalSearchParams<{ id: string, width?: string; height?: string }>();
  const photo = PHOTOS.find((p) => p.id === id);
  if (!photo) return null;

  return (
    <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center', backgroundColor: 'transparent' }}>
      <Link.AppleZoomTarget>
        <Image
          source={{ uri: getFullUri(photo.seed) }}
          style={{ width: '100%', height: '100%' }}
          contentFit="contain"
          recyclingKey={photo.id}
        />
      </Link.AppleZoomTarget>
    </View>
  );
}
