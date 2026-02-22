import { Stack } from 'expo-router';
import { FlatList } from 'react-native';
import PhotoCell from '@/components/photo-cell';
import { PHOTOS } from '@/data/photos';

export default function GalleryPage() {
  return (
    <>
      <Stack.Screen.Title large>Photos</Stack.Screen.Title>

      <FlatList
        data={PHOTOS}
        numColumns={3}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => <PhotoCell photo={item} />}
        contentInsetAdjustmentBehavior="automatic"
        columnWrapperStyle={{ gap: 1 }}
        contentContainerStyle={{ gap: 2 }}
      />
    </>
  );
}
