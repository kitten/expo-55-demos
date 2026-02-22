import { Stack, useRouter } from 'expo-router';
import { FlatList } from 'react-native';
import MovieCard from '../components/movie-card';
import { MOVIES } from '../data/movies';

export default function MoviesPage() {
  const router = useRouter();

  return (
    <>
      <Stack.Screen.Title large>Movies</Stack.Screen.Title>

      <FlatList
        data={MOVIES}
        numColumns={2}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => <MovieCard movie={item} />}
        contentInsetAdjustmentBehavior="automatic"
        columnWrapperStyle={{ gap: 8 }}
        contentContainerStyle={{ padding: 12, gap: 8 }}
      />

      <Stack.Toolbar placement="left">
        <Stack.Toolbar.SearchBarSlot />
        <Stack.Toolbar.Button onPress={() => router.push('/watchlist')}>
          <Stack.Toolbar.Icon sf="bookmark" />
        </Stack.Toolbar.Button>
      </Stack.Toolbar>

      <Stack.Toolbar placement="right">
        <Stack.Toolbar.Button>
          <Stack.Toolbar.Icon sf="film" />
        </Stack.Toolbar.Button>
        <Stack.Toolbar.Button>
          <Stack.Toolbar.Icon sf="magnifyingglass" />
        </Stack.Toolbar.Button>
      </Stack.Toolbar>

      <Stack.SearchBar onChangeText={()=>{}} />
    </>
  );
}
