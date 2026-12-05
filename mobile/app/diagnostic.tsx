import { useRouter } from 'expo-router';
import { useEffect, useState } from 'react';
import { ActivityIndicator, Pressable, Text, View } from 'react-native';
import { HelperText, ProgressBar } from 'react-native-paper';
import { Button, Heading, Screen } from '../src/components/ui';
import { useAuth } from '../src/store/auth';
import { useLearning } from '../src/store/learning';

type Result = { topicId: string; title: string; correct: boolean };

export default function Diagnostic() {
  const router = useRouter();
  const { diagnostic, diagnosticAnswers, loadDiagnostic, answerDiagnostic, submitDiagnostic } = useLearning();
  const refreshUser = useAuth((s) => s.refreshUser);
  const [index, setIndex] = useState(0);
  const [results, setResults] = useState<Result[] | null>(null);
  const [error, setError] = useState('');
  const [busy, setBusy] = useState(false);

  useEffect(() => {
    loadDiagnostic().catch((e) => setError(e.message));
  }, [loadDiagnostic]);

  async function finish() {
    setBusy(true);
    setError('');
    try {
      setResults(await submitDiagnostic());
      await refreshUser();
    } catch (e) {
      setError((e as Error).message);
    } finally {
      setBusy(false);
    }
  }

  if (results) {
    const strong = results.filter((r) => r.correct);
    const gaps = results.filter((r) => !r.correct);
    return (
      <Screen>
        <Heading title="Your path is ready" subtitle="We built it from your answers." />
        <View className="gap-2 rounded-2xl border border-line bg-white p-4">
          <Text className="font-semibold text-ink">Strong already</Text>
          <Text className="text-muted">{strong.length ? strong.map((r) => r.title).join(', ') : 'Nothing yet. We will start from the basics.'}</Text>
        </View>
        <View className="gap-2 rounded-2xl border border-saffron bg-white p-4">
          <Text className="font-semibold text-ink">Needs practice</Text>
          <Text className="text-muted">{gaps.length ? gaps.map((r) => r.title).join(', ') : 'No gaps found. We will keep raising the difficulty.'}</Text>
        </View>
        <Button mode="contained" onPress={() => router.replace('/(tabs)/path')}>
          See my path
        </Button>
      </Screen>
    );
  }

  if (!diagnostic.length) {
    return (
      <View className="flex-1 items-center justify-center gap-3 bg-chalk px-6">
        {error ? <HelperText type="error">{error}</HelperText> : <ActivityIndicator />}
      </View>
    );
  }

  const q = diagnostic[index];
  const selected = diagnosticAnswers[q.id];
  const last = index === diagnostic.length - 1;

  return (
    <Screen>
      <ProgressBar progress={(index + 1) / diagnostic.length} color="#1f9d57" />
      <Text className="text-muted">
        Question {index + 1} of {diagnostic.length}
      </Text>
      <Text className="text-2xl font-bold text-ink">{q.prompt}</Text>
      <View className="gap-3">
        {q.options.map((opt, i) => (
          <Pressable
            key={opt}
            onPress={() => answerDiagnostic(q.id, i)}
            className={`rounded-2xl border p-4 ${selected === i ? 'border-leaf bg-mint' : 'border-line bg-white'}`}
          >
            <Text className="text-base text-ink">{opt}</Text>
          </Pressable>
        ))}
      </View>
      {error ? <HelperText type="error">{error}</HelperText> : null}
      <Button
        mode="contained"
        disabled={selected === undefined || busy}
        loading={busy}
        onPress={() => (last ? finish() : setIndex(index + 1))}
      >
        {last ? 'Build my path' : 'Next question'}
      </Button>
    </Screen>
  );
}
