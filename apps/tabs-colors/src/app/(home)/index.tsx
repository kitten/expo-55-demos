import { Color } from 'expo-router';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { Image } from 'expo-image';
import {
  Host, Card, Text, Column, Row, Box, Spacer, Surface, Button, LazyColumn, ListItem, Divider,
} from '@expo/ui/jetpack-compose';
import {
  paddingAll, padding, fillMaxWidth, height, width, clip, Shapes, background, weight, size, fillMaxSize,
} from '@expo/ui/jetpack-compose/modifiers';
import { CURRENTLY_READING, RECOMMENDED, type Book } from '../../data/books';

const c = Color.android.dynamic;

function ReadingProgressCard({ book }: { book: Book }) {
  const pct = Math.round((book.progress ?? 0) * 100);
  return (
    <Card variant="elevated" modifiers={[width(220)]}>
      <Column modifiers={[fillMaxWidth()]}>
        <Box modifiers={[fillMaxWidth(), height(140)]}>
          <Image
            source={{ uri: book.cover }}
            style={{ width: '100%', height: '100%' }}
            contentFit="cover"
          />
        </Box>
        <Column modifiers={[paddingAll(14), fillMaxWidth()]}>
          <Text style={{ typography: 'titleSmall' }} color={c.onSurface as string} maxLines={1}>
            {book.title}
          </Text>
          <Text style={{ typography: 'bodySmall' }} color={c.onSurfaceVariant as string} maxLines={1}>
            {book.author}
          </Text>
          <Spacer modifiers={[height(10)]} />
          <Row verticalAlignment="center" horizontalArrangement={{ spacedBy: 8 }} modifiers={[fillMaxWidth()]}>
            <Box modifiers={[weight(1), height(4), clip(Shapes.RoundedCorner(2)), background(c.surfaceVariant)]}>
              <Box modifiers={[height(4), fillMaxWidth(book.progress ?? 0), background(c.primary)]} />
            </Box>
            <Text style={{ typography: 'labelSmall' }} color={c.primary as string}>
              {pct}%
            </Text>
          </Row>
        </Column>
      </Column>
    </Card>
  );
}

function RecommendedCard({ book }: { book: Book }) {
  return (
    <Card variant="outlined" modifiers={[width(150)]}>
      <Column modifiers={[fillMaxWidth()]}>
        <Box modifiers={[fillMaxWidth(), height(200)]}>
          <Image
            source={{ uri: book.cover }}
            style={{ width: '100%', height: '100%' }}
            contentFit="cover"
          />
        </Box>
        <Column modifiers={[paddingAll(12), fillMaxWidth()]}>
          <Text style={{ typography: 'labelLarge' }} color={c.onSurface as string} maxLines={1}>
            {book.title}
          </Text>
          <Text style={{ typography: 'bodySmall' }} color={c.onSurfaceVariant as string} maxLines={1}>
            {book.author}
          </Text>
        </Column>
      </Column>
    </Card>
  );
}

export default function HomeScreen() {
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
        {/* Greeting */}
        <Surface
          color={c.primaryContainer}
          contentColor={c.onPrimaryContainer}
          modifiers={[fillMaxWidth(), clip(Shapes.RoundedCorner(24))]}
        >
          <Column modifiers={[paddingAll(24), fillMaxWidth()]}>
            <Text style={{ typography: 'headlineMedium' }} color={c.primary as string}>
              Good afternoon
            </Text>
            <Spacer modifiers={[height(4)]} />
            <Text style={{ typography: 'bodyLarge' }} color={c.onPrimaryContainer as string}>
              Pick up where you left off, or discover something new.
            </Text>
          </Column>
        </Surface>

        {/* Continue Reading */}
        <Text style={{ typography: 'titleMedium' }} color={c.onSurface as string}>
          Continue Reading
        </Text>

        <Row horizontalArrangement={{ spacedBy: 12 }}>
          {CURRENTLY_READING.map((book) => (
            <ReadingProgressCard key={book.id} book={book} />
          ))}
        </Row>

        {/* Recommended */}
        <Text style={{ typography: 'titleMedium' }} color={c.onSurface as string}>
          Recommended for You
        </Text>

        <Row horizontalArrangement={{ spacedBy: 12 }}>
          {RECOMMENDED.slice(0, 4).map((book) => (
            <RecommendedCard key={book.id} book={book} />
          ))}
        </Row>

        {/* Reading Stats */}
        <Surface
          color={c.secondaryContainer}
          contentColor={c.onSecondaryContainer}
          modifiers={[fillMaxWidth(), clip(Shapes.RoundedCorner(20))]}
        >
          <Column modifiers={[paddingAll(20), fillMaxWidth()]}>
            <Text style={{ typography: 'titleMedium' }} color={c.onSecondaryContainer as string}>
              This Month
            </Text>
            <Spacer modifiers={[height(12)]} />
            <Row horizontalArrangement="spaceEvenly" modifiers={[fillMaxWidth()]}>
              <Column horizontalAlignment="center">
                <Text style={{ typography: 'headlineMedium' }} color={c.secondary as string}>
                  4
                </Text>
                <Text style={{ typography: 'labelSmall' }} color={c.onSecondaryContainer as string}>
                  Books
                </Text>
              </Column>
              <Column horizontalAlignment="center">
                <Text style={{ typography: 'headlineMedium' }} color={c.secondary as string}>
                  847
                </Text>
                <Text style={{ typography: 'labelSmall' }} color={c.onSecondaryContainer as string}>
                  Pages
                </Text>
              </Column>
              <Column horizontalAlignment="center">
                <Text style={{ typography: 'headlineMedium' }} color={c.secondary as string}>
                  12h
                </Text>
                <Text style={{ typography: 'labelSmall' }} color={c.onSecondaryContainer as string}>
                  Read Time
                </Text>
              </Column>
            </Row>
          </Column>
        </Surface>

        {/* Daily Pick */}
        <Surface
          color={c.tertiaryContainer}
          contentColor={c.onTertiaryContainer}
          modifiers={[fillMaxWidth(), clip(Shapes.RoundedCorner(20))]}
        >
          <Column modifiers={[paddingAll(20), fillMaxWidth()]}>
            <Text style={{ typography: 'labelMedium' }} color={c.tertiary as string}>
              DAILY PICK
            </Text>
            <Spacer modifiers={[height(8)]} />
            <Text style={{ typography: 'titleLarge' }} color={c.onTertiaryContainer as string}>
              {RECOMMENDED[2].title}
            </Text>
            <Spacer modifiers={[height(4)]} />
            <Text style={{ typography: 'bodyMedium' }} color={c.onTertiaryContainer as string}>
              {RECOMMENDED[2].description}
            </Text>
            <Spacer modifiers={[height(12)]} />
            <Button variant="default" leadingIcon="rounded.PlayArrow">
              Start Reading
            </Button>
          </Column>
        </Surface>
      </LazyColumn>
    </Host>
  );
}
