import { Color } from 'expo-router';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import {
  Host, Card, Text, Column, Row, Box, Divider, Spacer,
  ListItem, LazyColumn, Button, Chip, Surface,
} from '@expo/ui/jetpack-compose';
import {
  paddingAll, padding, fillMaxWidth, height, clip, Shapes, background, weight,
} from '@expo/ui/jetpack-compose/modifiers';

const c = Color.android.dynamic;

const MOOD_ENTRIES = [
  { time: '8:30 AM', mood: 'Calm', note: 'Morning meditation, 10 minutes', color: c.primary },
  { time: '12:15 PM', mood: 'Energized', note: 'Great lunch with a friend', color: c.tertiary },
  { time: '3:00 PM', mood: 'Focused', note: 'Deep work session on the project', color: c.secondary },
  { time: '6:45 PM', mood: 'Grateful', note: 'Evening walk in the park', color: c.primary },
];

const GOALS = [
  { label: 'Meditate', done: true },
  { label: 'Journal', done: true },
  { label: 'Exercise', done: false },
];

export default function JournalHomePage() {
  const insets = useSafeAreaInsets();
  return (
    <Host style={{ flex: 1, margin: 0, padding: 0 }}>
      <LazyColumn
        verticalArrangement={{ spacedBy: 16 }}
        contentPadding={{
          start: 16 + insets.left,
          end: 16 + insets.right,
          top: 16 + insets.top,
          bottom: 32 + insets.bottom
        }}
      >
        {/* Greeting card */}
        <Surface
          color={c.primaryContainer}
          contentColor={c.onPrimaryContainer}
          modifiers={[fillMaxWidth(), clip(Shapes.RoundedCorner(28))]}
        >
          <Column modifiers={[paddingAll(24), fillMaxWidth()]}>
            <Text
              style={{ typography: 'displaySmall' }}
              color={c.primary as string}
            >
              Hello, Jordan
            </Text>
            <Spacer modifiers={[height(4)]} />
            <Text
              style={{ typography: 'bodyLarge' }}
              color={c.onPrimaryContainer as string}
            >
              Saturday, February 22
            </Text>
            <Spacer modifiers={[height(16)]} />
            <Text
              style={{ typography: 'titleMedium' }}
              color={c.onPrimaryContainer as string}
            >
              How are you feeling today?
            </Text>
            <Spacer modifiers={[height(4)]} />
            <Row horizontalArrangement={{ spacedBy: 8 }}>
              <Chip variant="suggestion" label="Great" leadingIcon="rounded.SentimentVerySatisfied" />
              <Chip variant="suggestion" label="Good" leadingIcon="rounded.SentimentSatisfied" />
              <Chip variant="suggestion" label="Okay" leadingIcon="rounded.SentimentNeutral" />
              <Chip variant="suggestion" label="Low" leadingIcon="rounded.SentimentDissatisfied" />
            </Row>
          </Column>
        </Surface>

        {/* Daily goals */}
        <Card variant="default" modifiers={[fillMaxWidth()]}>
          <Column modifiers={[paddingAll(20), fillMaxWidth()]}>
            <Row
              horizontalArrangement="spaceBetween"
              verticalAlignment="center"
              modifiers={[fillMaxWidth()]}
            >
              <Text
                style={{ typography: 'titleMedium' }}
                color={c.onSurface as string}
              >
                Daily Goals
              </Text>
              <Text
                style={{ typography: 'labelMedium' }}
                color={c.tertiary as string}
              >
                2 of 3
              </Text>
            </Row>
            <Spacer modifiers={[height(12)]} />
            <Row horizontalArrangement={{ spacedBy: 8 }}>
              {GOALS.map((goal) => (
                <Chip
                  key={goal.label}
                  variant="filter"
                  textStyle="bodySmall"
                  label={goal.label}
                  selected={goal.done}
                />
              ))}
            </Row>
          </Column>
        </Card>

        {/* Mood summary */}
        <Surface
          color={c.secondaryContainer}
          contentColor={c.onSecondaryContainer}
          modifiers={[fillMaxWidth(), clip(Shapes.RoundedCorner(20))]}
        >
          <Column modifiers={[paddingAll(20), fillMaxWidth()]}>
            <Text
              style={{ typography: 'titleMedium' }}
              color={c.onSecondaryContainer as string}
            >
              Today's Mood
            </Text>
            <Spacer modifiers={[height(4)]} />
            <Text
              style={{ typography: 'bodyMedium' }}
              color={c.onSecondaryContainer as string}
            >
              You've been feeling mostly positive today
            </Text>
            <Spacer modifiers={[height(16)]} />
            <Row modifiers={[fillMaxWidth(), height(8), clip(Shapes.RoundedCorner(4))]}>
              <Box modifiers={[weight(3), background(c.primary), height(8)]} />
              <Box modifiers={[weight(2), background(c.tertiary), height(8)]} />
              <Box modifiers={[weight(1), background(c.secondary), height(8)]} />
            </Row>
            <Spacer modifiers={[height(8)]} />
            <Row horizontalArrangement="spaceBetween" modifiers={[fillMaxWidth()]}>
              <Text
                style={{ typography: 'labelSmall' }}
                color={c.primary as string}
              >
                Positive
              </Text>
              <Text
                style={{ typography: 'labelSmall' }}
                color={c.tertiary as string}
              >
                Energized
              </Text>
              <Text
                style={{ typography: 'labelSmall' }}
                color={c.secondary as string}
              >
                Focused
              </Text>
            </Row>
          </Column>
        </Surface>

        {/* Entries */}
        <Text
          style={{ typography: 'titleMedium' }}
          color={c.onSurface as string}
          modifiers={[padding(0, 8, 0, 0)]}
        >
          Today's Entries
        </Text>

        <Card variant="outlined" modifiers={[fillMaxWidth()]}>
          <Column modifiers={[fillMaxWidth()]}>
            {MOOD_ENTRIES.map((entry, i) => (
              <Column key={entry.time}>
                {i > 0 && <Divider />}
                <ListItem
                  headline={entry.mood}
                  supportingText={entry.note}
                  overlineText={entry.time}
                  colors={{
                    headlineColor: c.onSurface,
                    supportingColor: c.onSurfaceVariant,
                    overlineColor: entry.color,
                  }}
                />
              </Column>
            ))}
          </Column>
        </Card>

        {/* Weekly insight */}
        <Surface
          color={c.tertiaryContainer}
          contentColor={c.onTertiaryContainer}
          modifiers={[fillMaxWidth(), clip(Shapes.RoundedCorner(20))]}
        >
          <Column modifiers={[paddingAll(20), fillMaxWidth()]}>
            <Text
              style={{ typography: 'titleMedium' }}
              color={c.onTertiaryContainer as string}
            >
              Weekly Insight
            </Text>
            <Spacer modifiers={[height(8)]} />
            <Text
              style={{ typography: 'bodyMedium' }}
              color={c.onTertiaryContainer as string}
            >
              Your mood has been steadily improving this week. Meditation and social time seem to have the biggest positive impact.
            </Text>
            <Spacer modifiers={[height(12)]} />
            <Button variant="borderless">
              View Full Report
            </Button>
          </Column>
        </Surface>

        {/* Streak */}
        <Surface
          color={c.errorContainer}
          contentColor={c.onErrorContainer}
          modifiers={[fillMaxWidth(), clip(Shapes.RoundedCorner(16))]}
        >
          <Row
            verticalAlignment="center"
            horizontalArrangement={{ spacedBy: 12 }}
            modifiers={[paddingAll(16), fillMaxWidth()]}
          >
            <Text style={{ typography: 'headlineMedium' }}>
              7
            </Text>
            <Column>
              <Text
                style={{ typography: 'titleSmall' }}
                color={c.onErrorContainer as string}
              >
                Day Streak
              </Text>
              <Text
                style={{ typography: 'bodySmall' }}
                color={c.onErrorContainer as string}
              >
                Keep it up! You're building a great habit.
              </Text>
            </Column>
          </Row>
        </Surface>

        {/* Quick add */}
        <Button variant="default" leadingIcon="rounded.Add">
          New Entry
        </Button>
      </LazyColumn>
    </Host>
  );
}
