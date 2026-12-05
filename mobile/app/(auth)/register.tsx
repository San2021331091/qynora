import { Link, useRouter } from 'expo-router';
import { useState } from 'react';
import { Text, View } from 'react-native';
import { HelperText } from 'react-native-paper';
import { Button, Heading, Screen, TextInput } from '../../src/components/ui';
import { useAuth } from '../../src/store/auth';

export default function Register() {
  const router = useRouter();
  const register = useAuth((s) => s.register);
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [invite, setInvite] = useState('');
  const [error, setError] = useState('');
  const [busy, setBusy] = useState(false);

  async function submit() {
    setBusy(true);
    setError('');
    try {
      await register(name, email, password, invite.trim());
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
        <Heading title="Create your account" subtitle="Start with a short diagnostic. It takes about five minutes." />
        <View className="gap-3">
          <TextInput mode="outlined" label="Full name" value={name} onChangeText={setName} />
          <TextInput mode="outlined" label="Email" value={email} onChangeText={setEmail} autoCapitalize="none" keyboardType="email-address" />
          <TextInput mode="outlined" label="Password (8+ characters)" value={password} onChangeText={setPassword} secureTextEntry />
          <TextInput mode="outlined" label="Teacher invite code (optional)" value={invite} onChangeText={setInvite} autoCapitalize="none" />
          {error ? <HelperText type="error">{error}</HelperText> : null}
        </View>
        <Button mode="contained" onPress={submit} loading={busy} disabled={busy || !name || !email || password.length < 8} contentStyle={{ paddingVertical: 6 }}>
          Create account
        </Button>
        <Text className="text-center text-muted">
          Already have an account?{' '}
          <Link href="/(auth)/login" className="font-semibold text-leaf">
            Log in
          </Link>
        </Text>
      </View>
    </Screen>
  );
}
