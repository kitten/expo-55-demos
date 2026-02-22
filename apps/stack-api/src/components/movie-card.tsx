import { Link } from 'expo-router';
import { Pressable, View, useWindowDimensions } from 'react-native';
import { Image } from 'expo-image';
import { TMDB_IMAGE_BASE, type Movie } from '../data/movies';

const PADDING = 12;
const GAP = 8;

export default function MovieCard({ movie }: { movie: Movie }) {
  const { width } = useWindowDimensions();
  const cardWidth = (width - PADDING * 2 - GAP) / 2;
  const cardHeight = cardWidth * 1.5;

  return (
    <Link href={`/${movie.id}`} asChild>
      <Link.Trigger withAppleZoom>
        <Pressable>
          <View
            style={{
              width: cardWidth,
              height: cardHeight,
              borderRadius: 12,
              borderCurve: 'continuous',
              overflow: 'hidden',
              backgroundColor: '#1c1c1e',
            }}
          >
            <Image
              source={{ uri: `${TMDB_IMAGE_BASE}${movie.posterPath}` }}
              style={{ flex: 1 }}
              contentFit="cover"
            />
          </View>
        </Pressable>
      </Link.Trigger>
      <Link.Preview />
      <Link.Menu>
        <Link.MenuAction icon="bookmark">
          Add to Watchlist
        </Link.MenuAction>
        <Link.MenuAction icon="square.and.arrow.up">
          Share
        </Link.MenuAction>
      </Link.Menu>
    </Link>
  );
}
