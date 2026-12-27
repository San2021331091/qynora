import { useRouter } from 'expo-router';
import { Image, Pressable, Text, View } from 'react-native';
import { Card, Chip, BackHeader, Icon, IconBadge, Screen, Searchbar } from '../src/components/ui';
import { diseases } from '../src/data/agri';
import { useState } from 'react';

export default function Diseases() {
  const router = useRouter(); const [q, setQ] = useState('');
  const list = diseases.filter((d) => (d.name + d.crop + d.bangla).toLowerCase().includes(q.toLowerCase()));
  return (
    <Screen>
      <BackHeader title="Disease & Pest" subtitle="Identify, treat and prevent crop problems" />
      <Searchbar placeholder="Search disease or crop…" value={q} onChangeText={setQ} className="rounded-2xl bg-white" style={{ elevation: 1 }} />
      <View className="flex-row flex-wrap gap-2">
        <Chip selected icon="bug" style={{ backgroundColor: '#fee2e2' }}>All</Chip>
        <Chip icon="sprout">Rice</Chip><Chip icon="food-apple">Vegetables</Chip><Chip icon="alert-outline">High risk</Chip>
      </View>
      {list.map((d) => (
        <Pressable key={d.id} onPress={() => router.push(`/disease/${d.id}`)}>
          <Card mode="elevated" className="overflow-hidden rounded-[26px] bg-white" elevation={1}>
            <View className="h-1.5" style={{ backgroundColor: d.color }} />
            <Card.Content className="gap-3 p-5">
              <View className="flex-row items-center gap-3">
                <Image source={d.image} resizeMode="cover" style={{ width: 64, height: 64, borderRadius: 18 }} />
                <View className="flex-1">
                  <Text className="text-lg font-extrabold text-ink">{d.name}</Text>
                  <Text className="text-sm text-muted">{d.bangla} · {d.crop}</Text>
                </View>
                <Chip compact style={{ backgroundColor: d.soft }} textStyle={{ color: d.color, fontWeight: '800' }}>{d.severity} risk</Chip>
              </View>
              <Text className="text-sm leading-5 text-muted">{d.symptoms}</Text>
              <View className="flex-row items-center gap-1">
                <Text className="font-extrabold text-leaf">View treatment</Text>
                <Icon name="arrow-right" size={16} color="#16a34a" />
              </View>
            </Card.Content>
          </Card>
        </Pressable>
      ))}
    </Screen>
  );
}
