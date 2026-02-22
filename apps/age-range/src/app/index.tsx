import { Color } from 'expo-router';
import * as AgeRange from 'expo-age-range';
import { Pressable, View, Text, TouchableHighlight } from 'react-native';
import { useState } from 'react';

export default function MoviesPage() {
  const [_result, setResult] = useState<AgeRange.AgeRangeResponse | { error: string } | null>(null);

  const requestAgeRange = async () => {
    try {
      const ageRange = await AgeRange.requestAgeRangeAsync({
        threshold1: 10,
        threshold2: 13,
        threshold3: 18,
      });
      setResult(ageRange);
    } catch (error: any) {
      console.error(error);
      setResult({ error: error.message });
    }
  };

  return (
    <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}>
      <TouchableHighlight onPress={requestAgeRange}>
        <Text style={{ color: Color.ios.label }}>
          Age Gate
        </Text>
      </TouchableHighlight>
    </View>
  );
}
