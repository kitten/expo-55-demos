import { Link, Stack, useIsPreview, useLocalSearchParams } from 'expo-router';
import { useWindowDimensions } from 'react-native';
import { Image } from 'expo-image';
import { MOVIES, TMDB_IMAGE_BASE } from '../data/movies';

export default function MovieDetailsPage() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const { width } = useWindowDimensions();
  const movie = MOVIES.find((m) => m.id === id);

  const isPreview = useIsPreview();

  if (!movie) return null;

  return (
    <>
      <Stack.Screen.BackButton displayMode="minimal" />
      <Stack.Screen.Title children="" />

      {!isPreview ? (
        <Stack.Toolbar placement="right">
          <Stack.Toolbar.Button>
            <Stack.Toolbar.Icon sf="bookmark" />
          </Stack.Toolbar.Button>
          <Stack.Toolbar.Button>
            <Stack.Toolbar.Icon sf="square.and.arrow.up" />
          </Stack.Toolbar.Button>
        </Stack.Toolbar>
      ) : null}

      <Link.AppleZoomTarget>
        <Image
          source={{ uri: `${TMDB_IMAGE_BASE}${movie.posterPath}` }}
          style={{ width, height: width * 1.5 }}
          contentFit="cover"
        />
      </Link.AppleZoomTarget>
    </>
  );
}
