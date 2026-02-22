import { useState } from 'react';
import { Stack, Color } from 'expo-router';
import { Image } from 'expo-image';
import { TouchableWithoutFeedback, Keyboard, TextInput, useColorScheme } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

const avatarSource = require('@/assets/avatar.png');

export default function ComposePage() {
  const scheme = useColorScheme();
  const isDark = scheme === 'dark';

  const [alternate, setAlternate] = useState(false);
  const [alignment, setAlignment] = useState(false);

  const [text, setText] = useState('');
  const [bold, setBold] = useState(false);
  const [italic, setItalic] = useState(false);
  const [underline, setUnderline] = useState(false);

  return (
    <>
      <Stack.Screen.Title children="" />

      <Stack.Toolbar placement="right">
        <Stack.Toolbar.Button icon="message">
          <Stack.Toolbar.Badge children="4" />
        </Stack.Toolbar.Button>
      </Stack.Toolbar>

      {alternate ? (
        <Stack.Toolbar placement="bottom">
          <Stack.Toolbar.Button
            icon={alignment ? "text.justify" : "text.alignleft"}
            selected={alignment}
            onPress={() => setAlignment((v) => !v)}
            separateBackground
          />

          <Stack.Toolbar.Spacer />

          <Stack.Toolbar.Button icon="square.and.arrow.up" />
          <Stack.Toolbar.Button icon="sharedwithyou" />

          <Stack.Toolbar.Spacer width={alignment ? 1 : undefined} />

          <Stack.Toolbar.Button
            icon="square.and.pencil"
            onPress={() => setAlternate(false)}
            separateBackground
          />
        </Stack.Toolbar>
      ) : (
        <Stack.Toolbar placement="bottom">
          <Stack.Toolbar.View separateBackground hidesSharedBackground key="avatar">
            <Image
              source={avatarSource}
              style={{
                width: 48,
                height: 48,
                borderRadius: 48,
                borderColor: Color.ios.separator,
                backgroundColor: Color.ios.systemBackground,
                borderWidth: 1,
              }}
            />
          </Stack.Toolbar.View>

          <Stack.Toolbar.Button icon="checklist" />
          <Stack.Toolbar.Button icon="photo.on.rectangle" />

          <Stack.Toolbar.Menu icon="ellipsis.circle">
            <Stack.Toolbar.Menu inline palette>
              <Stack.Toolbar.MenuAction
                icon="bold"
                isOn={bold}
                onPress={() => setBold((v) => !v)}
              />
              <Stack.Toolbar.MenuAction
                icon="italic"
                isOn={italic}
                onPress={() => setItalic((v) => !v)}
              />
              <Stack.Toolbar.MenuAction
                icon="underline"
                isOn={underline}
                onPress={() => setUnderline((v) => !v)}
              />
            </Stack.Toolbar.Menu>

            <Stack.Toolbar.Menu inline>
              <Stack.Toolbar.MenuAction icon="link" onPress={() => {}}>
                Add Link
              </Stack.Toolbar.MenuAction>
              <Stack.Toolbar.MenuAction icon="textformat.alt" onPress={() => {}}>
                Text Format
              </Stack.Toolbar.MenuAction>
              <Stack.Toolbar.MenuAction icon="doc.viewfinder" onPress={() => {}}>
                Scan Document
              </Stack.Toolbar.MenuAction>
              <Stack.Toolbar.MenuAction icon="trash" destructive onPress={() => {}}>
                Delete Note
              </Stack.Toolbar.MenuAction>
            </Stack.Toolbar.Menu>
          </Stack.Toolbar.Menu>

          <Stack.Toolbar.Spacer />

          <Stack.Toolbar.Button variant="done" icon="checkmark" onPress={() => setAlternate(true)} />
        </Stack.Toolbar>
      )}

      <TouchableWithoutFeedback onPress={Keyboard.dismiss}>
        <SafeAreaView style={{ flex: 1, paddingTop: 35 }}>
          <TextInput
            multiline
            scrollEnabled={false}
            placeholder="Start writing…"
            placeholderTextColor={isDark ? '#636366' : '#AEAEB2'}
            value={text}
            onChangeText={setText}
            autoFocus={false}
            style={{
              padding: 20,
              paddingTop: 16,
              fontSize: 17,
              lineHeight: 26,
              textAlignVertical: 'top',
              color: isDark ? '#FFFFFF' : '#000000',
              userSelect: 'none',
            }}
          />
        </SafeAreaView>
      </TouchableWithoutFeedback>
    </>
  );
}
