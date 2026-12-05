import { Redirect } from 'expo-router';
import { ActivityIndicator, View } from 'react-native';
import { useAuth } from '../src/store/auth';

export default function Index() {
  const { hydrated, token } = useAuth();
  if (!hydrated) {
    return (
      <View className="flex-1 items-center justify-center bg-chalk">
        <ActivityIndicator />
      </View>
    );
  }
  return <Redirect href={token ? '/(tabs)/home' : '/(auth)/login'} />;
}
