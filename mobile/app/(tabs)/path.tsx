import { useFocusEffect, useRouter } from 'expo-router';
import { useCallback } from 'react';
import { Pressable, Text, View } from 'react-native';
import { Chip } from 'react-native-paper';
import { Heading, MasteryBar, Screen } from '../../src/components/ui';
import { useLearning } from '../../src/store/learning';

const label = { next: 'Next up', upcoming: 'Coming up', mastered: 'Mastered' } as const;

export default function PathScreen() {
  const router = useRouter();
  const { path, refresh } = useLearning();

  useFocusEffect(
    useCallback(() => {
      refresh().catch(() => {});
    }, [refresh]),
  );

  return (
    <Screen tabs>
      <Heading title="My path" subtitle="Ordered for you. Tap a topic to practise." />
      {path.map((item) => (
        <Pressable
          key={item.topicId}
          onPress={() => router.push(`/practice/${item.topicId}`)}
          className={`gap-3 rounded-2xl border p-4 ${item.status === 'next' ? 'border-leaf bg-white' : 'border-line bg-white'}`}
        >
          <View className="flex-row items-center justify-between">
            <Text className="text-lg font-semibold text-ink">{item.title}</Text>
            <Chip compact selected={item.status === 'next'}>
              {label[item.status]}
            </Chip>
          </View>
          <Text className="text-muted">{item.description}</Text>
          <MasteryBar value={item.score} mastered={item.mastered} />
          <Text className="text-sm text-muted">{Math.round(item.score)}% mastery</Text>
        </Pressable>
      ))}
    </Screen>
  );
}
