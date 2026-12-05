import { useFocusEffect } from 'expo-router';
import { useCallback } from 'react';
import { Text, View } from 'react-native';
import { Heading, MasteryBar, Screen, Stat } from '../../src/components/ui';
import { useLearning } from '../../src/store/learning';

export default function ProgressScreen() {
  const { path, progress, refresh } = useLearning();

  useFocusEffect(
    useCallback(() => {
      refresh().catch(() => {});
    }, [refresh]),
  );

  return (
    <Screen tabs>
      <Heading title="Progress" subtitle="How much you have learned so far." />
      {progress ? (
        <>
          <View className="flex-row gap-3">
            <Stat label="Overall mastery" value={`${progress.overall}%`} />
            <Stat label="Accuracy" value={`${progress.accuracy}%`} />
          </View>
          <View className="flex-row gap-3">
            <Stat label="Questions answered" value={`${progress.answered}`} />
            <Stat label="Topics mastered" value={`${progress.mastered}/${progress.totalTopics}`} />
          </View>
        </>
      ) : null}
      <View className="gap-4 rounded-2xl border border-line bg-white p-4">
        <Text className="text-lg font-semibold text-ink">By topic</Text>
        {path.map((p) => (
          <View key={p.topicId} className="gap-1">
            <View className="flex-row justify-between">
              <Text className="text-ink">{p.title}</Text>
              <Text className="text-muted">{Math.round(p.score)}%</Text>
            </View>
            <MasteryBar value={p.score} mastered={p.mastered} />
          </View>
        ))}
      </View>
    </Screen>
  );
}
