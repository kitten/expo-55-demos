import { Color } from 'expo-router';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { Image } from 'expo-image';
import {
  Host, Card, Text, Column, Row, Box, Spacer, Surface, Chip, LazyColumn, ListItem, Divider,
} from '@expo/ui/jetpack-compose';
import {
  paddingAll, padding, fillMaxWidth, height, width, clip, Shapes, background, weight, size,
} from '@expo/ui/jetpack-compose/modifiers';
import { CURRENTLY_READING, WANT_TO_READ, FINISHED, type Book } from '../../data/books';

const c = Color.android.dynamic;

function BookListItem({ book, showProgress }: { book: Book; showProgress?: boolean }) {
  const pct = Math.round((book.progress ?? 0) * 100);
  return (
    <Row
      verticalAlignment="center"
      horizontalArrangement={{ spacedBy: 14 }}
      modifiers={[fillMaxWidth(), paddingAll(4)]}
    >
      <Box modifiers={[width(48), height(72), clip(Shapes.RoundedCorner(6))]}>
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
          {book.author}
        </Text>
        {showProgress && book.progress != null && book.progress < 1 && (
          <>
            <Spacer modifiers={[height(6)]} />
            <Row verticalAlignment="center" horizontalArrangement={{ spacedBy: 8 }} modifiers={[fillMaxWidth()]}>
              <Box modifiers={[weight(1), height(4), clip(Shapes.RoundedCorner(2)), background(c.surfaceVariant)]}>
                <Box modifiers={[height(4), fillMaxWidth(book.progress), background(c.primary)]} />
              </Box>
              <Text style={{ typography: 'labelSmall' }} color={c.primary as string}>
                {pct}%
              </Text>
            </Row>
          </>
        )}
      </Column>
      <Column horizontalAlignment="center">
        <Row verticalAlignment="center" horizontalArrangement={{ spacedBy: 2 }}>
          <Text style={{ typography: 'labelSmall' }} color={c.tertiary as string}>
            ★ {book.rating}
          </Text>
        </Row>
      </Column>
    </Row>
  );
}

export default function LibraryScreen() {
  const insets = useSafeAreaInsets();
  return (
    <Host style={{ flex: 1 }}>
      <LazyColumn
        verticalArrangement={{ spacedBy: 16 }}
        contentPadding={{
          start: 16 + insets.left,
          end: 16 + insets.right,
          top: 16,
          bottom: 32 + insets.bottom,
        }}
      >
        {/* Stats strip */}
        <Row horizontalArrangement={{ spacedBy: 8 }}>
          <Chip variant="assist" label="7 Books" leadingIcon="rounded.LibraryBooks" />
          <Chip variant="assist" label="2 Reading" leadingIcon="rounded.AutoStories" />
          <Chip variant="assist" label="3 Finished" leadingIcon="rounded.CheckCircle" />
        </Row>

        {/* Currently Reading */}
        <Text style={{ typography: 'titleMedium' }} color={c.onSurface as string}>
          Currently Reading
        </Text>
        <Card variant="default" modifiers={[fillMaxWidth()]}>
          <Column modifiers={[paddingAll(12), fillMaxWidth()]}>
            {CURRENTLY_READING.map((book, i) => (
              <Column key={book.id}>
                {i > 0 && <Divider />}
                <BookListItem book={book} showProgress />
              </Column>
            ))}
          </Column>
        </Card>

        {/* Want to Read */}
        <Text style={{ typography: 'titleMedium' }} color={c.onSurface as string}>
          Want to Read
        </Text>
        <Card variant="outlined" modifiers={[fillMaxWidth()]}>
          <Column modifiers={[paddingAll(12), fillMaxWidth()]}>
            {WANT_TO_READ.map((book, i) => (
              <Column key={book.id}>
                {i > 0 && <Divider />}
                <BookListItem book={book} />
              </Column>
            ))}
          </Column>
        </Card>

        {/* Finished */}
        <Text style={{ typography: 'titleMedium' }} color={c.onSurface as string}>
          Finished
        </Text>
        <Card variant="outlined" modifiers={[fillMaxWidth()]}>
          <Column modifiers={[paddingAll(12), fillMaxWidth()]}>
            {FINISHED.map((book, i) => (
              <Column key={book.id}>
                {i > 0 && <Divider />}
                <BookListItem book={book} />
              </Column>
            ))}
          </Column>
        </Card>

        {/* Reading Goal */}
        <Surface
          color={c.primaryContainer}
          contentColor={c.onPrimaryContainer}
          modifiers={[fillMaxWidth(), clip(Shapes.RoundedCorner(20))]}
        >
          <Column modifiers={[paddingAll(20), fillMaxWidth()]}>
            <Row horizontalArrangement="spaceBetween" verticalAlignment="center" modifiers={[fillMaxWidth()]}>
              <Text style={{ typography: 'titleMedium' }} color={c.onPrimaryContainer as string}>
                2026 Reading Goal
              </Text>
              <Text style={{ typography: 'headlineSmall' }} color={c.primary as string}>
                5 / 24
              </Text>
            </Row>
            <Spacer modifiers={[height(12)]} />
            <Box modifiers={[fillMaxWidth(), height(8), clip(Shapes.RoundedCorner(4)), background(c.surfaceVariant)]}>
              <Box modifiers={[height(8), fillMaxWidth(5 / 24), background(c.primary)]} />
            </Box>
            <Spacer modifiers={[height(8)]} />
            <Text style={{ typography: 'bodySmall' }} color={c.onPrimaryContainer as string}>
              You're on track! Keep reading to hit your yearly goal.
            </Text>
          </Column>
        </Surface>
      </LazyColumn>
    </Host>
  );
}
