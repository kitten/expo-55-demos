import { Image, Text, HStack, VStack, ProgressView, Spacer } from '@expo/ui/swift-ui';
import { font, foregroundStyle, padding, frame } from '@expo/ui/swift-ui/modifiers';
import { registerWidgetLayout, updateWidgetSnapshot, type WidgetBase } from 'expo-widgets';

interface DeliveryStatusProps {
}

const DeliveryWidget = ({ family }: WidgetBase<DeliveryStatusProps>) => {
  'widget';

  if (family === 'systemSmall') {
    return (
      <VStack spacing={8} modifiers={[padding({ all: 14 })]}>
        <HStack spacing={6} alignment="center">
          <Image systemName="shippingbox.fill" size={18} color="#FF9500" />
          <Text modifiers={[font({ weight: 'semibold', size: 12 })]}>
            En Route
          </Text>
        </HStack>
        <Spacer />
        <VStack spacing={4}>
          <ProgressView value={0.75} modifiers={[foregroundStyle('#FF9500')]} />
          <Text modifiers={[font({ weight: 'bold', size: 22 })]}>
            ~20 min
          </Text>
          <Text modifiers={[font({ size: 12 }), foregroundStyle('secondary')]}>
            3 stops away
          </Text>
        </VStack>
      </VStack>
    );
  }

  if (family === 'accessoryCircular') {
    return (
      <VStack>
        <Image systemName="shippingbox.fill" size={20} color="#FF9500" />
      </VStack>
    );
  }

  if (family === 'accessoryRectangular') {
    return (
      <VStack spacing={2} alignment="leading">
        <HStack spacing={4} alignment="center">
          <Image systemName="shippingbox.fill" size={12} />
          <Text modifiers={[font({ weight: 'semibold', size: 12 })]}>
            Out for Delivery
          </Text>
        </HStack>
        <Text modifiers={[font({ size: 11 }), foregroundStyle('secondary')]}>
          Arriving in ~20 min
        </Text>
        <ProgressView value={0.75} />
      </VStack>
    );
  }

  // systemMedium (default)
  return (
    <VStack spacing={8} modifiers={[padding({ all: 14 })]}>
      <HStack spacing={8} alignment="center">
        <Image systemName="shippingbox.fill" size={24} color="#FF9500" modifiers={[frame({ width: 40, height: 40 })]} />
        <VStack spacing={2} alignment="leading">
          <Text modifiers={[font({ weight: 'semibold', size: 15 })]}>
            En Route
          </Text>
          <Text modifiers={[font({ size: 13 }), foregroundStyle('secondary')]}>
            Order #ORD-7829
          </Text>
        </VStack>
        <Spacer />
        <VStack spacing={2} alignment="trailing">
          <Text modifiers={[font({ weight: 'bold', size: 17 })]}>
            ~20 min
          </Text>
          <Text modifiers={[font({ size: 12 }), foregroundStyle('secondary')]}>
            3 stops away
          </Text>
        </VStack>
      </HStack>
      <ProgressView value={0.75} modifiers={[foregroundStyle('#FF9500')]} />
      <HStack spacing={0}>
        <Text modifiers={[font({ size: 11 }), foregroundStyle('tertiary')]}>
          Warehouse
        </Text>
        <Spacer />
        <Text modifiers={[font({ size: 11 }), foregroundStyle('tertiary')]}>
          In Transit
        </Text>
        <Spacer />
        <Text modifiers={[font({ size: 11, weight: 'medium' })]}>
          Delivering
        </Text>
        <Spacer />
        <Text modifiers={[font({ size: 11 }), foregroundStyle('tertiary')]}>
          Delivered
        </Text>
      </HStack>
    </VStack>
  );
};

registerWidgetLayout('DeliveryWidget', DeliveryWidget);
updateWidgetSnapshot('DeliveryWidget', {});
