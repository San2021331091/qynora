import { Link, useRouter } from 'expo-router';
import { useState } from 'react';
import { Text, View } from 'react-native';
import { HelperText } from 'react-native-paper';
import { Button, Heading, Screen, TextInput } from '../../src/components/ui';
import { useAuth } from '../../src/store/auth';

export default function Login() {
  const router = useRouter();
  const login = useAuth((s) => s.login);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [busy, setBusy] = useState(false);

  async function submit() {
    setBusy(true);
    setError('');
    try {
      await login(email, password);
      router.replace('/(tabs)/home');
    } catch (e) {
      setError((e as Error).message);
    } finally {
      setBusy(false);
    }
  }

  return (
    <Screen>
      <View className="mt-10 gap-6">
        <Heading title="Welcome back" subtitle="Log in to continue your learning path." />
        <View className="gap-3">
          <TextInput
            mode="outlined"
            label="Email"
            value={email}
            onChangeText={setEmail}
            autoCapitalize="none"
            keyboardType="email-address"
          />
          <TextInput mode="outlined" label="Password" value={password} onChangeText={setPassword} secureTextEntry />
          {error ? <HelperText type="error">{error}</HelperText> : null}
        </View>
        <Button mode="contained" onPress={submit} loading={busy} disabled={busy || !email || !password} contentStyle={{ paddingVertical: 6 }}>
          Log in
        </Button>
        <Text className="text-center text-muted">
          New to QYNORA?{' '}
          <Link href="/(auth)/register" className="font-semibold text-leaf">
            Create an account
          </Link>
        </Text>
      </View>
    </Screen>
  );
}
