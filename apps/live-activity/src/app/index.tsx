import { Stack, Color } from 'expo-router';
import { startLiveActivity, endLiveActivity } from 'expo-widgets';
import { useState } from 'react';
import {
  Host, VStack, HStack, Text, Image, Spacer, ProgressView,
  LabeledContent,
} from '@expo/ui/swift-ui';
import { font, foregroundStyle, padding, background } from '@expo/ui/swift-ui/modifiers';
import { shapes } from '@expo/ui/swift-ui/modifiers';

export default function HomePage() {
  const [activityId, setActivityId] = useState<string | null>(null);

  const toggleLiveActivity = () => {
    if (activityId) {
      endLiveActivity(activityId, 'immediate');
      setActivityId(null);
    } else {
      const newActivityId = startLiveActivity('FlightActivity', {
        status: 'Out for Delivery',
        etaMinutes: 90,
      });
      setActivityId(newActivityId);
    }
  };

  return (
    <>
      <Stack.Screen options={{ title: 'Flight Tracker' }} />

      <Stack.Toolbar placement="right">
        <Stack.Toolbar.Button
          icon="binoculars"
          selected={!!activityId}
          onPress={() => toggleLiveActivity()}
        />
      </Stack.Toolbar>

      <Host style={{ flex: 1 }}>
        <VStack spacing={16} modifiers={[padding({ all: 20 })]}>
          {/* Flight header */}
          <VStack spacing={4}>
            <HStack spacing={8} alignment="center">
              <Image systemName="airplane.circle.fill" size={28} color={Color.ios.systemBlue} />
              <Text modifiers={[font({ weight: 'bold', size: 22 })]}>
                AA 1234
              </Text>
              <Spacer />
              <Text modifiers={[
                font({ weight: 'semibold', size: 14 }),
                foregroundStyle('#34C759'),
                padding({ horizontal: 10, vertical: 4 }),
                background('#34C75920', shapes.capsule()),
              ]}>
                On Time
              </Text>
            </HStack>
            <Text modifiers={[font({ size: 14 }), foregroundStyle({ type: 'hierarchical', style: 'secondary' })]}>
              Boeing 777-300ER
            </Text>
          </VStack>

          {/* Route card */}
          <VStack spacing={12} modifiers={[
            padding({ all: 16 }),
            background(Color.ios.secondarySystemGroupedBackground, shapes.roundedRectangle({ cornerRadius: 16 })),
          ]}>
            <HStack spacing={0} alignment="top">
              <VStack spacing={2}>
                <Text modifiers={[font({ weight: 'bold', size: 32 })]}>SFO</Text>
                <Text modifiers={[font({ size: 14 }), foregroundStyle({ type: 'hierarchical', style: 'secondary' })]}>
                  San Francisco
                </Text>
                <Text modifiers={[font({ size: 13 }), foregroundStyle({ type: 'hierarchical', style: 'tertiary' })]}>
                  Terminal 2, Gate B22
                </Text>
              </VStack>
              <Spacer />
              <VStack spacing={2}>
                <Image systemName="airplane" size={20} color={Color.ios.systemBlue} />
              </VStack>
              <Spacer />
              <VStack spacing={2} alignment="trailing">
                <Text modifiers={[font({ weight: 'bold', size: 32 })]}>JFK</Text>
                <Text modifiers={[font({ size: 14 }), foregroundStyle({ type: 'hierarchical', style: 'secondary' })]}>
                  New York
                </Text>
                <Text modifiers={[font({ size: 13 }), foregroundStyle({ type: 'hierarchical', style: 'tertiary' })]}>
                  Terminal 8, Gate 14
                </Text>
              </VStack>
            </HStack>

            {/* Progress */}
            <VStack spacing={6}>
              <ProgressView value={0.62} modifiers={[foregroundStyle(Color.ios.systemBlue as string)]} />
              <HStack spacing={0}>
                <Text modifiers={[font({ size: 12, weight: 'medium' })]}>8:30 AM</Text>
                <Spacer />
                <Text modifiers={[font({ size: 12, weight: 'semibold' }), foregroundStyle(Color.ios.systemBlue as string)]}>
                  62% complete
                </Text>
                <Spacer />
                <Text modifiers={[font({ size: 12, weight: 'medium' })]}>5:15 PM</Text>
              </HStack>
            </VStack>
          </VStack>

          {/* Time remaining */}
          <HStack spacing={0} modifiers={[
            padding({ all: 16 }),
            background(Color.ios.systemBlue, shapes.roundedRectangle({ cornerRadius: 16 })),
          ]}>
            <VStack spacing={2}>
              <Text modifiers={[font({ size: 13 }), foregroundStyle('#FFFFFFBB')]}>
                Time Remaining
              </Text>
              <Text modifiers={[font({ weight: 'bold', size: 28 }), foregroundStyle('white')]}>
                2h 18m
              </Text>
            </VStack>
            <Spacer />
            <VStack spacing={2} alignment="trailing">
              <Text modifiers={[font({ size: 13 }), foregroundStyle('#FFFFFFBB')]}>
                Arriving
              </Text>
              <Text modifiers={[font({ weight: 'bold', size: 28 }), foregroundStyle('white')]}>
                5:15 PM
              </Text>
            </VStack>
          </HStack>

          {/* Flight details */}
          <VStack spacing={0} modifiers={[
            background(Color.ios.secondarySystemGroupedBackground, shapes.roundedRectangle({ cornerRadius: 16 })),
          ]}>
            <LabeledContent label="Altitude" modifiers={[padding({ horizontal: 16, vertical: 12 })]}>
              <Text modifiers={[font({ weight: 'medium' })]}>38,000 ft</Text>
            </LabeledContent>
            <LabeledContent label="Ground Speed" modifiers={[padding({ horizontal: 16, vertical: 12 })]}>
              <Text modifiers={[font({ weight: 'medium' })]}>512 mph</Text>
            </LabeledContent>
            <LabeledContent label="Distance Remaining" modifiers={[padding({ horizontal: 16, vertical: 12 })]}>
              <Text modifiers={[font({ weight: 'medium' })]}>982 mi</Text>
            </LabeledContent>
            <LabeledContent label="Tail Number" modifiers={[padding({ horizontal: 16, vertical: 12 })]}>
              <Text modifiers={[font({ weight: 'medium' }), foregroundStyle({ type: 'hierarchical', style: 'secondary' })]}>
                N772AA
              </Text>
            </LabeledContent>
          </VStack>

          <Spacer />
        </VStack>
      </Host>
    </>
  );
}
