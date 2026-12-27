import { MaterialCommunityIcons } from '@expo/vector-icons';
import { Tabs } from 'expo-router';
import { useWindowDimensions } from 'react-native';
import { palette } from '../../src/theme';

type Icon = keyof typeof MaterialCommunityIcons.glyphMap;
const tab = (title: string, icon: Icon) => ({
  title,
  tabBarIcon: ({ color, size, focused }: { color: string; size: number; focused: boolean }) => (
    <MaterialCommunityIcons name={icon} color={color} size={focused ? size + 2 : size} />
  ),
});

export default function TabsLayout() {
  const { width } = useWindowDimensions();
  const wide = width >= 900;
  return (
    <Tabs screenOptions={{
      headerShown: false,
      tabBarPosition: wide ? 'left' : 'bottom',
      tabBarActiveTintColor: palette.leaf,
      tabBarInactiveTintColor: palette.muted,
      tabBarActiveBackgroundColor: '#dcfce7',
      tabBarStyle: wide
        ? { width: 104, backgroundColor: '#ffffff', borderRightColor: palette.line, paddingTop: 28 }
        : { height: 78, paddingTop: 8, paddingBottom: 16, backgroundColor: '#ffffff', borderTopColor: palette.line, elevation: 8 },
      tabBarLabelStyle: { fontSize: 12, fontWeight: '700' },
      tabBarItemStyle: { borderRadius: 18, marginHorizontal: wide ? 10 : 4, marginVertical: wide ? 4 : 0 },
    }}>
      <Tabs.Screen name="home" options={tab('Home', 'home-variant')} />
      <Tabs.Screen name="crops" options={tab('My Crops', 'sprout')} />
      <Tabs.Screen name="market" options={tab('Market', 'storefront-outline')} />
      <Tabs.Screen name="advisory" options={tab('Advisory', 'lightbulb-on-outline')} />
      <Tabs.Screen name="profile" options={tab('Profile', 'account-circle-outline')} />
      <Tabs.Screen name="calendar" options={{ href: null }} />
      <Tabs.Screen name="path" options={{ href: null }} />
      <Tabs.Screen name="progress" options={{ href: null }} />
    </Tabs>
  );
}
