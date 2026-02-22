import { Stack, Color, useIsFocused } from 'expo-router';
import {
  Host, VStack, HStack, Text, Image, Spacer, ProgressView,
  Form, Section, LabeledContent,
} from '@expo/ui/swift-ui';
import { font, foregroundStyle, padding, frame, background } from '@expo/ui/swift-ui/modifiers';
import { shapes } from '@expo/ui/swift-ui/modifiers';
import { useLayoutEffect } from 'react';
import { updateWidgetSnapshot, updateWidgetTimeline } from 'expo-widgets';

const TRACKING_STEPS = [
  { label: 'Order Placed', time: 'Feb 21, 9:14 AM', done: true },
  { label: 'Shipped', time: 'Feb 21, 3:45 PM', done: true },
  { label: 'In Transit', time: 'Feb 22, 8:00 AM', done: true },
  { label: 'Out for Delivery', time: 'Feb 23, 10:32 AM', done: true },
  { label: 'Delivered', time: 'Estimated 11:50 AM', done: false },
];

export default function HomePage() {
  const isFocused = useIsFocused();

  useLayoutEffect(() => {
    updateWidgetSnapshot('DeliveryWidget', {});
  }, [isFocused]);

  return (
    <>
      <Stack.Screen options={{ title: 'Delivery' }} />

      <Host style={{ flex: 1 }}>
        <Form>
          {/* Status banner */}
          <Section>
            <VStack spacing={12} modifiers={[padding({ vertical: 4 })]}>
              <HStack spacing={12} alignment="center">
                <Image
                  systemName="shippingbox.fill"
                  size={32}
                  color="#FF9500"
                  modifiers={[
                    frame({ width: 52, height: 52 }),
                    background('#FF950018', shapes.roundedRectangle({ cornerRadius: 14 })),
                  ]}
                />
                <VStack spacing={2} alignment="leading">
                  <Text modifiers={[font({ weight: 'bold', size: 18 })]}>
                    Out for Delivery
                  </Text>
                  <Text modifiers={[font({ size: 14 }), foregroundStyle({ type: 'hierarchical', style: 'secondary' })]}>
                    Arriving in ~20 minutes
                  </Text>
                </VStack>
              </HStack>
              <ProgressView value={0.75} modifiers={[foregroundStyle('#FF9500')]} />
              <HStack spacing={0}>
                <Text modifiers={[font({ size: 11 }), foregroundStyle({ type: 'hierarchical', style: 'tertiary' })]}>
                  Shipped
                </Text>
                <Spacer />
                <Text modifiers={[font({ size: 11 }), foregroundStyle({ type: 'hierarchical', style: 'tertiary' })]}>
                  In Transit
                </Text>
                <Spacer />
                <Text modifiers={[font({ size: 11, weight: 'medium' })]}>
                  Delivering
                </Text>
                <Spacer />
                <Text modifiers={[font({ size: 11 }), foregroundStyle({ type: 'hierarchical', style: 'tertiary' })]}>
                  Delivered
                </Text>
              </HStack>
            </VStack>
          </Section>

          {/* Order details */}
          <Section title="Order Details">
            <LabeledContent label="Order Number">
              <Text modifiers={[font({ weight: 'medium' })]}>ORD-7829</Text>
            </LabeledContent>
            <LabeledContent label="Carrier">
              <Text modifiers={[font({ weight: 'medium' })]}>FedEx Express</Text>
            </LabeledContent>
            <LabeledContent label="Tracking">
              <Text modifiers={[font({ weight: 'medium' }), foregroundStyle(Color.ios.systemBlue as string)]}>
                7948 2910 3847
              </Text>
            </LabeledContent>
            <LabeledContent label="Items">
              <Text modifiers={[font({ weight: 'medium' })]}>2 items</Text>
            </LabeledContent>
          </Section>

          {/* Tracking history */}
          <Section title="Tracking History">
            {TRACKING_STEPS.map((step) => (
              <HStack key={step.label} spacing={12} alignment="center" modifiers={[padding({ vertical: 2 })]}>
                <Image
                  systemName={step.done ? 'checkmark.circle.fill' : 'circle.dotted'}
                  size={20}
                  color={step.done ? '#FF9500' : Color.ios.systemGray3}
                />
                <VStack spacing={1} alignment="leading">
                  <Text modifiers={[font({ weight: step.done ? 'medium' : 'regular', size: 15 })]}>
                    {step.label}
                  </Text>
                  <Text modifiers={[font({ size: 13 }), foregroundStyle({ type: 'hierarchical', style: 'secondary' })]}>
                    {step.time}
                  </Text>
                </VStack>
              </HStack>
            ))}
          </Section>

          {/* Delivery address */}
          <Section title="Delivery Address">
            <VStack spacing={2} alignment="leading" modifiers={[padding({ vertical: 2 })]}>
              <Text modifiers={[font({ weight: 'medium', size: 15 })]}>
                Jordan Smith
              </Text>
              <Text modifiers={[font({ size: 14 }), foregroundStyle({ type: 'hierarchical', style: 'secondary' })]}>
                742 Evergreen Terrace
              </Text>
              <Text modifiers={[font({ size: 14 }), foregroundStyle({ type: 'hierarchical', style: 'secondary' })]}>
                San Francisco, CA 94110
              </Text>
            </VStack>
          </Section>
        </Form>
      </Host>
    </>
  );
}
