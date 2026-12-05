import { MaterialCommunityIcons } from '@expo/vector-icons';
import { Redirect, Tabs } from 'expo-router';
import { useAuth } from '../../src/store/auth';

type Icon = keyof typeof MaterialCommunityIcons.glyphMap;

const tab = (title: string, icon: Icon) => ({
  title,
  tabBarIcon: ({ color, size }: { color: string; size: number }) => (
    <MaterialCommunityIcons name={icon} color={color} size={size} />
  ),
});

export default function TabsLayout() {
  const token = useAuth((s) => s.token);
  if (!token) return <Redirect href="/(auth)/login" />;
  return (
    <Tabs screenOptions={{ headerShown: false, tabBarActiveTintColor: '#1f9d57', tabBarInactiveTintColor: '#5b7266' }}>
      <Tabs.Screen name="home" options={tab('Home', 'home-variant')} />
      <Tabs.Screen name="path" options={tab('My path', 'map-marker-path')} />
      <Tabs.Screen name="progress" options={tab('Progress', 'chart-line')} />
      <Tabs.Screen name="profile" options={tab('Profile', 'account-circle-outline')} />
    </Tabs>
  );
}
