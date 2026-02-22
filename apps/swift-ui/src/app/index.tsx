import { useState } from 'react';
import { Stack, Color } from 'expo-router';
import {
  Host, Form, Section, Toggle, Slider, LabeledContent, Text, HStack, Image,
  Picker,
} from '@expo/ui/swift-ui';
import { foregroundStyle, pickerStyle, tag } from '@expo/ui/swift-ui/modifiers';

export default function DisplayBrightnessPage() {
  const [appearance, setAppearance] = useState<string>('light');
  const [automatic, setAutomatic] = useState(true);
  const [boldText, setBoldText] = useState(false);
  const [brightness, setBrightness] = useState(0.75);
  const [trueTone, setTrueTone] = useState(true);
  const [raiseToWake, setRaiseToWake] = useState(true);
  const [alwaysOnDisplay, setAlwaysOnDisplay] = useState(true);

  return (
    <>
      <Stack.Toolbar placement="left">
        <Stack.Toolbar.Button icon="chevron.left" />
      </Stack.Toolbar>
      <Stack.Screen.Title>Display & Brightness</Stack.Screen.Title>

      <Host style={{ flex: 1 }}>
        <Form>
          <Section title="Appearance">
            <Picker
              selection={appearance}
              onSelectionChange={(v) => setAppearance(String(v))}
              modifiers={[pickerStyle('segmented')]}
            >
              <Text modifiers={[tag('light')]}>Light</Text>
              <Text modifiers={[tag('dark')]}>Dark</Text>
            </Picker>
            <Toggle label="Automatic" isOn={automatic} onIsOnChange={setAutomatic} />
          </Section>

          <Section footer={
            <Text>Choose your preferred look for Liquid Glass.</Text>
          }>
            <LabeledContent label="Liquid Glass">
              <HStack spacing={8}>
                <Text>Clear</Text>
                <Image systemName="chevron.right" size={12} color={Color.ios.secondaryLabel} />
              </HStack>
            </LabeledContent>
          </Section>

          <Section>
            <LabeledContent label="Text Size">
              <Image systemName="chevron.right" size={12} color={Color.ios.secondaryLabel} />
            </LabeledContent>
            <Toggle label="Bold Text" isOn={boldText} onIsOnChange={setBoldText} />
          </Section>

          <Section title="Brightness" footer={
            <Text>Automatically adapt iPhone display based on ambient lighting conditions to make colors appear consistent in different environments.</Text>
          }>
            <Slider
              value={brightness}
              min={0}
              max={1}
              onValueChange={setBrightness}
              minimumValueLabel={<Image systemName="sun.min.fill" size={24} color={Color.ios.secondaryLabel} />}
              maximumValueLabel={<Image systemName="sun.max.fill" size={24} color={Color.ios.secondaryLabel} />}
            />
            <Toggle label="True Tone" isOn={trueTone} onIsOnChange={setTrueTone} />
          </Section>

          <Section>
            <LabeledContent label="Night Shift">
              <HStack spacing={8} alignment="center">
                <Text modifiers={[foregroundStyle({ type: 'hierarchical', style: 'secondary' })]}>Off</Text>
                <Image systemName="chevron.right" size={12} color={Color.ios.secondaryLabel} />
              </HStack>
            </LabeledContent>
          </Section>

          <Section>
            <LabeledContent label="Auto-Lock">
              <HStack spacing={8} alignment="center">
                <Text modifiers={[foregroundStyle({ type: 'hierarchical', style: 'secondary' })]}>30 Seconds</Text>
                <Image systemName="chevron.right" size={12} color={Color.ios.secondaryLabel} />
              </HStack>
            </LabeledContent>
            <Toggle label="Raise to Wake" isOn={raiseToWake} onIsOnChange={setRaiseToWake} />
          </Section>

          <Section footer={
            <Text>Always On Display dims the Lock Screen while keeping information like time, widgets, and notifications, visible using minimmal power.</Text>
          }>
            <Toggle label="Always On Display" isOn={alwaysOnDisplay} onIsOnChange={setAlwaysOnDisplay} />
          </Section>

          <Section title="Display" footer={
            <Text>Choose a view for iPhone. Larger Text shows larger controls. Default shows more content.</Text>
          }>
            <LabeledContent label="Display Zoom">
              <HStack spacing={8} alignment="center">
                <Text modifiers={[foregroundStyle({ type: 'hierarchical', style: 'secondary' })]}>Default</Text>
                <Image systemName="chevron.right" size={12} color={Color.ios.secondaryLabel} />
              </HStack>
            </LabeledContent>
          </Section>
        </Form>
      </Host>
    </>
  );
}
