import { useRouter } from 'expo-router';
import { Pressable, Text, View } from 'react-native';
import { Avatar, Button, Card, Chip, Heading, Hero, Icon, IconBadge, List, Screen } from '../../src/components/ui';
import { crops, farmer } from '../../src/data/agri';
import { palette } from '../../src/theme';

export default function Profile() {
  const router = useRouter();
  const menu = [
    { t:'My Crops', s:`${crops.length} crops · ${farmer.land}`, i:'sprout', c:palette.leaf, soft:'#dcfce7', r:'/(tabs)/crops' },
    { t:'Crop Calendar', s:'Rabi season plan', i:'calendar-month', c:palette.coral, soft:'#ffedd5', r:'/(tabs)/calendar' },
    { t:'Irrigation Schedule', s:'5 plots monitored', i:'water', c:palette.sky, soft:'#e0f2fe', r:'/irrigation' },
    { t:'Notifications', s:'2 unread alerts', i:'bell-outline', c:palette.violet, soft:'#ede9fe', r:'/notifications' },
    { t:'Farm Settings', s:'Location, units, language', i:'cog-outline', c:palette.muted, soft:'#f2f7ee', r:'/settings' },
  ];
  return (
    <Screen tabs>
      <Heading title="Profile" />
      <Hero>
        <View className="flex-row items-center gap-4">
          <Avatar.Text size={64} label="SS" style={{ backgroundColor: '#f59e0b' }} labelStyle={{ fontWeight: '800', fontSize: 24 }} />
          <View className="flex-1 gap-1">
            <Text className="text-2xl font-extrabold text-white">{farmer.name}</Text>
            <Text className="text-mint">{farmer.farm}</Text>
            <View className="flex-row items-center gap-1">
              <Icon name="map-marker" size={15} color="#86efac" />
              <Text className="text-sm text-mint">{farmer.village} · {farmer.land}</Text>
            </View>
          </View>
        </View>
        <View className="mt-5 flex-row gap-2">
          {[['5','Crops'],['4.2','Acres'],['82%','Avg health']].map(([v,l]) => (
            <View key={l} className="flex-1 items-center rounded-2xl py-3" style={{ backgroundColor: 'rgba(255,255,255,0.10)' }}>
              <Text className="text-lg font-extrabold text-white">{v}</Text>
              <Text className="text-xs text-mint">{l}</Text>
            </View>
          ))}
        </View>
      </Hero>
      <Card mode="elevated" className="rounded-3xl bg-white" elevation={1}>
        <Card.Content className="p-2">
          {menu.map((m, idx) => (
            <View key={m.t}>
              <Pressable onPress={() => router.push(m.r as any)} className="flex-row items-center gap-3 p-3">
                <IconBadge icon={m.i} color={m.c} soft={m.soft} size={46} />
                <View className="flex-1">
                  <Text className="font-extrabold text-ink">{m.t}</Text>
                  <Text className="text-sm text-muted">{m.s}</Text>
                </View>
                <Icon name="chevron-right" color={palette.muted} />
              </Pressable>
              {idx < menu.length - 1 ? <View className="ml-16 h-px bg-line" /> : null}
            </View>
          ))}
        </Card.Content>
      </Card>
      <Button mode="outlined" icon="phone-outline" contentStyle={{ height: 50 }} className="rounded-2xl">Call agriculture officer</Button>
    </Screen>
  );
}
