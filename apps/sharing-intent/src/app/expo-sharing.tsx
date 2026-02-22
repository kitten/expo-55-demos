import { Stack, Color, useRouter } from 'expo-router';
import { Image } from 'expo-image';
import { View, Text, TextInput, ScrollView, Pressable, ActivityIndicator } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { SymbolView } from 'expo-symbols';
import { useState } from 'react';

const FILTERS = ['Normal', 'Clarendon', 'Gingham', 'Moon', 'Lark', 'Reyes', 'Juno'];

const ACTION_ROWS: { label: string; icon: string }[] = [
  { label: 'Tag People', icon: 'person.crop.rectangle' },
  { label: 'Add Location', icon: 'location' },
  { label: 'Add Music', icon: 'music.note' },
  { label: 'Also post to', icon: 'arrow.turn.up.right' },
];

export default function Share() {
  const { error, resolvedSharedPayloads, isResolving } = require('expo-sharing').useIncomingShare();
  const router = useRouter();
  const insets = useSafeAreaInsets();
  const [caption, setCaption] = useState('');
  const [selectedFilter, setSelectedFilter] = useState('Normal');

  const payload = resolvedSharedPayloads?.[0];
  const imageUri = payload?.contentUri;

  const goBack = () => (router.canGoBack() ? router.back() : router.replace('/'));

  if (error) {
    return (
      <>
        <Stack.Toolbar placement="left">
          <Stack.Toolbar.Button icon="xmark" onPress={goBack} />
        </Stack.Toolbar>
        <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center', padding: 32 }}>
          <SymbolView
            name="exclamationmark.triangle"
            size={48}
            tintColor={Color.ios.systemRed as string}
            style={{ marginBottom: 16 }}
          />
          <Text style={{ fontSize: 17, color: Color.ios.label as string, textAlign: 'center' }}>
            Something went wrong while loading the shared image.
          </Text>
        </View>
      </>
    );
  }

  if (isResolving || !imageUri) {
    return (
      <>
        <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}>
          <ActivityIndicator size="large" color={Color.ios.systemBlue as string} />
          <Text style={{ fontSize: 15, color: Color.ios.secondaryLabel as string, marginTop: 12 }}>
            Loading image...
          </Text>
        </View>
      </>
    );
  }

  return (
    <>
      <Stack.Toolbar placement="left">
        <Stack.Toolbar.Button icon="xmark" onPress={goBack} />
      </Stack.Toolbar>

      <Stack.Toolbar placement="right">
        <Stack.Toolbar.Button
          icon="arrow.up.circle.fill"
          variant="done"
          onPress={goBack}
        >
          Share
        </Stack.Toolbar.Button>
      </Stack.Toolbar>

      <ScrollView
        style={{ flex: 1 }}
        contentContainerStyle={{ paddingBottom: insets.bottom + 20 }}
        contentInsetAdjustmentBehavior="automatic"
        keyboardDismissMode="on-drag"
      >
        {/* Hero image */}
        <Image
          source={{ uri: imageUri }}
          style={{
            width: '100%',
            aspectRatio: 1,
            backgroundColor: Color.ios.systemGray6 as string,
            marginTop: 3,
          }}
          contentFit="cover"
        />

        {/* Caption area */}
        <View
          style={{
            paddingHorizontal: 16,
            paddingTop: 18,
            paddingBottom: 20,
            borderBottomWidth: 0.5,
            borderBottomColor: Color.ios.separator as string,
            flexDirection: 'row',
            gap: 10,
            alignItems: 'flex-start',
          }}
        >
          <SymbolView
            name="text.bubble"
            size={20}
            tintColor={Color.ios.tertiaryLabel as string}
            style={{ marginTop: 2 }}
          />
          <TextInput
            placeholder="Write a caption..."
            placeholderTextColor={Color.ios.placeholderText as string}
            value={caption}
            onChangeText={setCaption}
            multiline
            style={{
              flex: 1,
              fontSize: 16,
              color: Color.ios.label as string,
              paddingTop: 0,
              minHeight: 72,
              textAlignVertical: 'top',
            }}
          />
        </View>

        {/* Filter strip */}
        <View
          style={{
            borderBottomWidth: 0.5,
            borderBottomColor: Color.ios.separator as string,
          }}
        >
          <Text
            style={{
              fontSize: 13,
              fontWeight: '600',
              color: Color.ios.secondaryLabel as string,
              textTransform: 'uppercase',
              letterSpacing: 0.5,
              paddingHorizontal: 16,
              paddingTop: 18,
              paddingBottom: 10,
            }}
          >
            Filters
          </Text>
          <ScrollView
            horizontal
            showsHorizontalScrollIndicator={false}
            contentContainerStyle={{ paddingHorizontal: 16, paddingBottom: 18, gap: 12 }}
          >
            {FILTERS.map((filter) => {
              const isSelected = selectedFilter === filter;
              return (
                <Pressable
                  key={filter}
                  onPress={() => setSelectedFilter(filter)}
                  style={{ alignItems: 'center', gap: 6 }}
                >
                  <View
                    style={{
                      borderRadius: 10,
                      borderCurve: 'continuous',
                      borderWidth: 2.5,
                      borderColor: isSelected
                        ? (Color.ios.systemBlue as string)
                        : 'transparent',
                      padding: 2,
                    }}
                  >
                    <Image
                      source={{ uri: imageUri }}
                      style={{
                        width: 64,
                        height: 64,
                        borderRadius: 8,
                        opacity: isSelected ? 1 : 0.55,
                      }}
                      contentFit="cover"
                    />
                  </View>
                  <Text
                    style={{
                      fontSize: 11,
                      fontWeight: isSelected ? '600' : '400',
                      color: isSelected
                        ? (Color.ios.systemBlue as string)
                        : (Color.ios.secondaryLabel as string),
                    }}
                  >
                    {filter}
                  </Text>
                </Pressable>
              );
            })}
          </ScrollView>
        </View>

        {/* Action rows */}
        <View>
          {ACTION_ROWS.map((item) => (
            <Pressable
              key={item.label}
              style={({ pressed }) => ({
                flexDirection: 'row',
                alignItems: 'center',
                paddingHorizontal: 16,
                paddingVertical: 13,
                gap: 14,
                borderBottomWidth: 0.5,
                borderBottomColor: Color.ios.separator as string,
                opacity: pressed ? 0.6 : 1,
              })}
            >
              <SymbolView
                name={item.icon as any}
                size={20}
                tintColor={Color.ios.secondaryLabel as string}
              />
              <Text style={{ flex: 1, fontSize: 16, color: Color.ios.label as string }}>
                {item.label}
              </Text>
              <SymbolView
                name="chevron.right"
                size={13}
                weight="semibold"
                tintColor={Color.ios.tertiaryLabel as string}
              />
            </Pressable>
          ))}
        </View>
      </ScrollView>
    </>
  );
}
