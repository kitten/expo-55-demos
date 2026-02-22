import { Color } from 'expo-router';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { Image } from 'expo-image';
import {
  Host, Card, Text, Column, Row, Box, Spacer, Surface, Chip, LazyColumn, ListItem, Divider,
} from '@expo/ui/jetpack-compose';
import {
  paddingAll, padding, fillMaxWidth, height, width, clip, Shapes, background, weight, size, clickable,
} from '@expo/ui/jetpack-compose/modifiers';
import { GENRES, POPULAR_THIS_WEEK, type Book } from '../../data/books';

const c = Color.android.dynamic;

function GenreChip({ name, icon }: { name: string; icon: string }) {
  return (
    <Chip variant="assist" label={name} leadingIcon={icon} />
  );
}

function PopularBookCard({ book }: { book: Book }) {
  return (
    <Card variant="elevated" modifiers={[width(140)]}>
      <Column modifiers={[fillMaxWidth()]}>
        <Box modifiers={[fillMaxWidth(), height(190)]}>
          <Image
            source={{ uri: book.cover }}
            style={{ width: '100%', height: '100%' }}
            contentFit="cover"
          />
        </Box>
        <Column modifiers={[paddingAll(10), fillMaxWidth()]}>
          <Text style={{ typography: 'labelLarge' }} color={c.onSurface as string} maxLines={1}>
            {book.title}
          </Text>
          <Text style={{ typography: 'bodySmall' }} color={c.onSurfaceVariant as string} maxLines={1}>
            {book.author}
          </Text>
          <Spacer modifiers={[height(4)]} />
          <Text style={{ typography: 'labelSmall' }} color={c.tertiary as string}>
            ★ {book.rating}
          </Text>
        </Column>
      </Column>
    </Card>
  );
}

export default function SearchScreen() {
  const insets = useSafeAreaInsets();
  return (
    <Host style={{ flex: 1 }}>
      <LazyColumn
        verticalArrangement={{ spacedBy: 20 }}
        contentPadding={{
          start: 16 + insets.left,
          end: 16 + insets.right,
          top: 16,
          bottom: 32 + insets.bottom,
        }}
      >
        {/* Genres */}
        <Text style={{ typography: 'titleMedium' }} color={c.onSurface as string}>
          Browse by Genre
        </Text>
        <Row horizontalArrangement={{ spacedBy: 8 }}>
          {GENRES.slice(0, 3).map((g) => (
            <GenreChip key={g.id} name={g.name} icon={g.icon} />
          ))}
        </Row>

        {/* Popular This Week */}
        <Text style={{ typography: 'titleMedium' }} color={c.onSurface as string}>
          Popular This Week
        </Text>
        <Row horizontalArrangement={{ spacedBy: 12 }}>
          {POPULAR_THIS_WEEK.map((book) => (
            <PopularBookCard key={book.id} book={book} />
          ))}
        </Row>

        {/* Staff Picks */}
        <Surface
          color={c.tertiaryContainer}
          contentColor={c.onTertiaryContainer}
          modifiers={[fillMaxWidth(), clip(Shapes.RoundedCorner(20))]}
        >
          <Column modifiers={[paddingAll(20), fillMaxWidth()]}>
            <Text style={{ typography: 'labelMedium' }} color={c.tertiary as string}>
              STAFF PICKS
            </Text>
            <Spacer modifiers={[height(8)]} />
            <Text style={{ typography: 'titleMedium' }} color={c.onTertiaryContainer as string}>
              This Week's Selection
            </Text>
            <Spacer modifiers={[height(4)]} />
            <Text style={{ typography: 'bodyMedium' }} color={c.onTertiaryContainer as string}>
              Our editors' favorite new reads, hand-picked for curious minds.
            </Text>
          </Column>
        </Surface>

        {/* New Releases */}
        <Text style={{ typography: 'titleMedium' }} color={c.onSurface as string}>
          New Releases
        </Text>
        <Card variant="outlined" modifiers={[fillMaxWidth()]}>
          <Column modifiers={[paddingAll(12), fillMaxWidth()]}>
            {POPULAR_THIS_WEEK.slice(0, 3).map((book, i) => (
              <Column key={book.id}>
                {i > 0 && <Divider />}
                <Row
                  verticalAlignment="center"
                  horizontalArrangement={{ spacedBy: 14 }}
                  modifiers={[fillMaxWidth(), paddingAll(4)]}
                >
                  <Box modifiers={[width(44), height(66), clip(Shapes.RoundedCorner(6))]}>
                    <Image
                      source={{ uri: book.cover }}
                      style={{ width: '100%', height: '100%' }}
                      contentFit="cover"
                    />
                  </Box>
                  <Column modifiers={[weight(1)]}>
                    <Text style={{ typography: 'bodyLarge' }} color={c.onSurface as string} maxLines={1}>
                      {book.title}
                    </Text>
                    <Text style={{ typography: 'bodySmall' }} color={c.onSurfaceVariant as string} maxLines={1}>
                      {book.author} · {book.genre}
                    </Text>
                  </Column>
                  <Text style={{ typography: 'labelSmall' }} color={c.tertiary as string}>
                    ★ {book.rating}
                  </Text>
                </Row>
              </Column>
            ))}
          </Column>
        </Card>

        {/* Reading Lists */}
        <Text style={{ typography: 'titleMedium' }} color={c.onSurface as string}>
          Curated Lists
        </Text>
        <Row horizontalArrangement={{ spacedBy: 12 }}>
          <Surface
            color={c.primaryContainer}
            contentColor={c.onPrimaryContainer}
            modifiers={[weight(1), clip(Shapes.RoundedCorner(16))]}
          >
            <Column modifiers={[paddingAll(16)]}>
              <Text style={{ typography: 'titleSmall' }} color={c.primary as string}>
                Best of 2025
              </Text>
              <Text style={{ typography: 'bodySmall' }} color={c.onPrimaryContainer as string}>
                24 books
              </Text>
            </Column>
          </Surface>
          <Surface
            color={c.secondaryContainer}
            contentColor={c.onSecondaryContainer}
            modifiers={[weight(1), clip(Shapes.RoundedCorner(16))]}
          >
            <Column modifiers={[paddingAll(16)]}>
              <Text style={{ typography: 'titleSmall' }} color={c.secondary as string}>
                Award Winners
              </Text>
              <Text style={{ typography: 'bodySmall' }} color={c.onSecondaryContainer as string}>
                18 books
              </Text>
            </Column>
          </Surface>
        </Row>
      </LazyColumn>
    </Host>
  );
}
