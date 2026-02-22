import { useEffect } from 'react';
import { GoogleMaps } from 'expo-maps';
import { useIsFocused, useRouter } from 'expo-router';

const SF_COORDINATES = {
  latitude: 37.7749,
  longitude: -122.4194,
};

const MARKERS = [
  { id: '1', coordinates: { latitude: 37.7849, longitude: -122.4094 }, title: 'Coffee House', snippet: 'Open until 9 PM' },
  { id: '2', coordinates: { latitude: 37.7699, longitude: -122.4294 }, title: 'Golden Gate Park', snippet: 'Park & Recreation' },
  { id: '3', coordinates: { latitude: 37.7789, longitude: -122.4144 }, title: 'Central Market', snippet: 'Groceries & More' },
];

export default function MapsPage() {
  const isFocused = useIsFocused();
  const router = useRouter();

  useEffect(() => {
    if (isFocused) {
      router.push('/sheet');
    }
  }, [isFocused]);

  return (
    <>
      <GoogleMaps.View
        style={{ flex: 1 }}
        cameraPosition={{
          coordinates: SF_COORDINATES,
          zoom: 10,
        }}
        markers={MARKERS}
        uiSettings={{
          compassEnabled: true,
          zoomControlsEnabled: false,
          myLocationButtonEnabled: false,
          mapToolbarEnabled: false,
        }}
        colorScheme={GoogleMaps.MapColorScheme.FOLLOW_SYSTEM}
      />
    </>
  );
}
