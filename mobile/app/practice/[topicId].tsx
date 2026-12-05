import { useLocalSearchParams, useRouter } from 'expo-router';
import { useEffect, useState } from 'react';
import { ActivityIndicator, Pressable, Text, View } from 'react-native';
import { HelperText } from 'react-native-paper';
import { Button, MasteryBar, Screen } from '../../src/components/ui';
import { useLearning } from '../../src/store/learning';

export default function Practice() {
  const { topicId } = useLocalSearchParams<{ topicId: string }>();
  const router = useRouter();
  const { question, feedback, loadQuestion, submitAnswer, refresh } = useLearning();
  const [selected, setSelected] = useState<number | null>(null);
  const [showHint, setShowHint] = useState(false);
  const [error, setError] = useState('');
  const [busy, setBusy] = useState(false);

  function next() {
    setSelected(null);
    setShowHint(false);
    setError('');
    loadQuestion(topicId).catch((e) => setError(e.message));
  }

  useEffect(next, [topicId]); // eslint-disable-line react-hooks/exhaustive-deps

  async function check() {
    if (selected === null) return;
    setBusy(true);
    try {
      await submitAnswer(selected);
      refresh().catch(() => {});
    } catch (e) {
      setError((e as Error).message);
    } finally {
      setBusy(false);
    }
  }

  if (!question) {
    return (
      <View className="flex-1 items-center justify-center bg-chalk px-6">
        {error ? <HelperText type="error">{error}</HelperText> : <ActivityIndicator />}
      </View>
    );
  }

  const style = (i: number) => {
    if (!feedback) return selected === i ? 'border-leaf bg-mint' : 'border-line bg-white';
    if (i === feedback.correctIndex) return 'border-leaf bg-mint';
    if (i === selected) return 'border-danger bg-white';
    return 'border-line bg-white';
  };

  return (
    <Screen>
      <Text className="text-2xl font-bold text-ink">{question.prompt}</Text>
      <View className="gap-3">
        {question.options.map((opt, i) => (
          <Pressable
            key={opt}
            disabled={!!feedback}
            onPress={() => setSelected(i)}
            className={`rounded-2xl border p-4 ${style(i)}`}
          >
            <Text className="text-base text-ink">{opt}</Text>
          </Pressable>
        ))}
      </View>

      {showHint && !feedback ? (
        <View className="rounded-2xl bg-white p-4">
          <Text className="text-ink">Hint: {question.hint}</Text>
        </View>
      ) : null}

      {feedback ? (
        <View className="gap-3 rounded-2xl bg-white p-4">
          <Text className={`text-lg font-bold ${feedback.correct ? 'text-leaf' : 'text-danger'}`}>
            {feedback.correct ? 'Correct' : 'Not quite'}
          </Text>
          <Text className="text-ink">{feedback.explanation}</Text>
          <MasteryBar value={feedback.mastery} mastered={feedback.mastered} />
          <Text className="text-sm text-muted">
            Topic mastery: {Math.round(feedback.mastery)}%{feedback.mastered ? ' (mastered)' : ''}
          </Text>
        </View>
      ) : null}

      {error ? <HelperText type="error">{error}</HelperText> : null}

      {feedback ? (
        <Button mode="contained" onPress={next}>
          Next question
        </Button>
      ) : (
        <View className="gap-2">
          <Button mode="contained" disabled={selected === null || busy} loading={busy} onPress={check}>
            Check answer
          </Button>
          <Button mode="text" onPress={() => setShowHint(true)} disabled={showHint}>
            Show hint
          </Button>
        </View>
      )}
      <Button mode="text" onPress={() => router.back()}>
        Done for now
      </Button>
    </Screen>
  );
}
