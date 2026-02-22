import { Image, Text, HStack, VStack, ProgressView, Spacer } from '@expo/ui/swift-ui';
import { font, foregroundStyle, padding, frame } from '@expo/ui/swift-ui/modifiers';
import { registerLiveActivityLayout } from 'expo-widgets';

interface FlightActivityProps {
}

const FlightActivity = (_props: FlightActivityProps) => {
  'widget';
  return {
    banner: (
      <VStack modifiers={[padding({ all: 16 })]}>
        <HStack alignment="center" spacing={4}>
          <Text modifiers={[font({ weight: 'semibold', size: 15 })]}>
            SFO
          </Text>
          <Image systemName="arrow.right" size={12} />
          <Text modifiers={[font({ weight: 'semibold', size: 15 })]}>
            JFK
          </Text>
          <Spacer />
          <Text modifiers={[font({ size: 13 }), foregroundStyle('secondary')]}>
            AA 1234
          </Text>
        </HStack>
        <Spacer modifiers={[frame({ height: 8 })]} />
        <HStack alignment="center" spacing={0}>
          <Image systemName="airplane.departure" size={14} color="secondary" />
          <Spacer />
          <Image systemName="airplane" size={16} color="#007AFF" />
          <Spacer />
          <Image systemName="airplane.arrival" size={14} color="secondary" />
        </HStack>
        <ProgressView value={0.62} modifiers={[foregroundStyle('#007AFF')]} />
        <Spacer modifiers={[frame({ height: 4 })]} />
        <HStack spacing={0}>
          <Text modifiers={[font({ size: 12 }), foregroundStyle('secondary')]}>
            8:30 AM
          </Text>
          <Spacer />
          <Text modifiers={[font({ size: 12, weight: 'medium' }), foregroundStyle('#007AFF')]}>
            2h 18m left
          </Text>
          <Spacer />
          <Text modifiers={[font({ size: 12 }), foregroundStyle('secondary')]}>
            5:15 PM
          </Text>
        </HStack>
      </VStack>
    ),
    compactLeading: (
      <HStack spacing={4} alignment="center">
        <Image systemName="airplane" size={14} color="#007AFF" />
        <Text modifiers={[font({ weight: 'semibold', size: 13 })]}>SFO</Text>
      </HStack>
    ),
    compactTrailing: (
      <Text modifiers={[font({ size: 13 }), foregroundStyle('#007AFF')]}>
        2h 18m
      </Text>
    ),
    minimal: <Image systemName="airplane" size={14} color="#007AFF" />,
    expandedLeading: (
      <VStack modifiers={[padding({ leading: 16, top: 8 })]}>
        <Text modifiers={[font({ weight: 'bold', size: 24 })]}>SFO</Text>
        <Text modifiers={[font({ size: 12 }), foregroundStyle('secondary')]}>
          San Francisco
        </Text>
        <Text modifiers={[font({ size: 12 }), foregroundStyle('secondary')]}>
          8:30 AM
        </Text>
      </VStack>
    ),
    expandedTrailing: (
      <VStack modifiers={[padding({ trailing: 16, top: 8 })]}>
        <Text modifiers={[font({ weight: 'bold', size: 24 })]}>JFK</Text>
        <Text modifiers={[font({ size: 12 }), foregroundStyle('secondary')]}>
          New York
        </Text>
        <Text modifiers={[font({ size: 12 }), foregroundStyle('secondary')]}>
          5:15 PM
        </Text>
      </VStack>
    ),
    expandedBottom: (
      <VStack modifiers={[padding({ horizontal: 16, bottom: 12 })]}>
        <ProgressView value={0.62} modifiers={[foregroundStyle('#007AFF')]} />
        <Spacer modifiers={[frame({ height: 6 })]} />
        <HStack spacing={0}>
          <Text modifiers={[font({ size: 12 }), foregroundStyle('secondary')]}>
            Gate B22
          </Text>
          <Spacer />
          <Text modifiers={[font({ size: 12, weight: 'medium' }), foregroundStyle('#007AFF')]}>
            On Time
          </Text>
          <Spacer />
          <Text modifiers={[font({ size: 12 }), foregroundStyle('secondary')]}>
            Gate 14
          </Text>
        </HStack>
      </VStack>
    ),
  };
};

registerLiveActivityLayout('FlightActivity', FlightActivity);
