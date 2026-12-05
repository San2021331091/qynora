import { useRouter } from 'expo-router';
import { Text, View } from 'react-native';
import { Button, Heading, Screen } from '../../src/components/ui';
import { useAuth } from '../../src/store/auth';
import { useLearning } from '../../src/store/learning';

export default function Profile() {
  const router = useRouter();
  const { user, logout } = useAuth();
  const reset = useLearning((s) => s.reset);

  return (
    <Screen tabs>
      <Heading title="Profile" />
      <View className="gap-1 rounded-2xl border border-line bg-white p-4">
        <Text className="text-lg font-semibold text-ink">{user?.name}</Text>
        <Text className="text-muted">{user?.email}</Text>
        <Text className="text-muted">{user?.role === 'teacher' ? 'Teacher account' : 'Learner account'}</Text>
      </View>
      <Button mode="outlined" onPress={() => router.push('/diagnostic')}>
        Retake diagnostic
      </Button>
      <Button
        mode="text"
        textColor="#c4452f"
        onPress={() => {
          reset();
          logout();
          router.replace('/(auth)/login');
        }}
      >
        Log out
      </Button>
    </Screen>
  );
}
