import { useFocusEffect, useRouter } from 'expo-router';
import { useCallback } from 'react';
import { Text, View } from 'react-native';
import { Button, Heading, MasteryBar, Screen, Stat } from '../../src/components/ui';
import { useAuth } from '../../src/store/auth';
import { useLearning } from '../../src/store/learning';

export default function Home() {
  const router = useRouter();
  const user = useAuth((s) => s.user);
  const { path, progress, refresh } = useLearning();

  useFocusEffect(
    useCallback(() => {
      refresh().catch(() => {});
    }, [refresh]),
  );

  const next = path.find((p) => p.status === 'next');
  const firstName = user?.name.split(' ')[0] ?? 'there';

  return (
    <Screen tabs>
      <Heading title={`Hi ${firstName}`} subtitle="Here is where you are today." />

      {progress && !progress.diagnosticDone ? (
        <View className="gap-3 rounded-3xl bg-forest p-6">
          <Text className="text-xl font-bold text-white">Find your starting point</Text>
          <Text className="text-mint">
            Answer {path.length || 5} short questions. QYNORA will build your personal path from the result.
          </Text>
          <Button mode="contained" buttonColor="#f0a92e" textColor="#0b2418" onPress={() => router.push('/diagnostic')}>
            Start diagnostic
          </Button>
        </View>
      ) : next ? (
        <View className="gap-3 rounded-3xl bg-forest p-6">
          <Text className="text-mint">Next on your path</Text>
          <Text className="text-2xl font-bold text-white">{next.title}</Text>
          <Text className="text-mint">{next.description}</Text>
          <MasteryBar value={next.score} />
          <Button
            mode="contained"
            buttonColor="#f0a92e"
            textColor="#0b2418"
            onPress={() => router.push(`/practice/${next.topicId}`)}
          >
            Practise now
          </Button>
        </View>
      ) : progress ? (
        <View className="rounded-3xl bg-mint p-6">
          <Text className="text-lg font-bold text-ink">You have mastered every topic.</Text>
          <Text className="text-muted">New topics will appear here when your teacher adds them.</Text>
        </View>
      ) : null}

      {progress ? (
        <View className="flex-row gap-3">
          <Stat label="Overall mastery" value={`${progress.overall}%`} />
          <Stat label="Topics mastered" value={`${progress.mastered}/${progress.totalTopics}`} />
        </View>
      ) : null}
    </Screen>
  );
}
